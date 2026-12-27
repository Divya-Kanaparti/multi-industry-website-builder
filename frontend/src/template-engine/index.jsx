import React from 'react';
import Gallery from './pages/TemplateGallery';
import Preview from './pages/TemplatePreview';
import Website from './pages/PublicWebsite';
import './module.css';

function scoped(Page) {
  return function TemplatePage(props) {
    return <div className="m3-site"><Page {...props} /></div>;
  };
}
export const TemplateGallery = scoped(Gallery);
export const TemplatePreview = scoped(Preview);
export const PublicSitePage = scoped(Website);
