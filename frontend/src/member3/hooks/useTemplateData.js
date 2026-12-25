import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import {
  getBusinessById,
  getIndustryTheme,
  getTemplates,
} from '../api/templateApi';

export function useTemplateData(websiteId, { industryOverride = null } = {}) {
  const [business, setBusiness] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [theme, setTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const reload = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [bizData, tplList] = await Promise.all([
          getBusinessById(websiteId, { signal: controller.signal, industryOverride }),
          getTemplates({ signal: controller.signal }),
        ]);

        const industryKey = industryOverride || bizData?.industry || bizData?.industry_key;
        const themeData = industryKey
          ? await getIndustryTheme(industryKey, { signal: controller.signal }).catch(() => null)
          : null;

        if (!active) return;
        setBusiness(bizData);
        setTemplates(tplList);
        setTheme(themeData);
      } catch (err) {
        if (!active || axios.isCancel(err) || err.name === 'CanceledError') return;
        setError(err);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [websiteId, industryOverride, reloadTick]);

  return { business, templates, theme, loading, error, reload };
}
