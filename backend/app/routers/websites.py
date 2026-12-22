"""
Website / Business Profile Router (app/routers/websites.py)
Owner: Member 3 (Backend & APIs)

Routes (prefix `/api/website`, all Protected via `Depends(get_current_user)`):
- `POST   /api/website`      -> create/save business details, stats, links & media URLs
- `GET    /api/website/my`   -> fetch logged-in client's business profile(s)
- `PUT    /api/website/{id}` -> update existing details (including Step 6 post-publish live updates)
- `DELETE /api/website/{id}` -> delete profile

TODO: Wire `APIRouter(prefix="/api/website", tags=["Websites"])` to `website_service`.
"""
