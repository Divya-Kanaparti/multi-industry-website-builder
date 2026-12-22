"""
Website / Business Profile Service (app/services/website_service.py)
Owner: Member 3 (Backend & APIs)

TODO: What to implement in this file:
1. `create_business_profile(db: Session, user_id: int, payload: BusinessProfileCreate) -> BusinessProfile`:
   - Normalize `google_map_link` via `normalize_google_map_embed_url`.
   - Create `BusinessProfile` (`is_published=False`) and child rows:
     `BusinessService`, `BusinessPortfolio`, `BusinessGalleryImage`, `BusinessReview`.
   - Commit and return full profile with relationships loaded.
2. `get_user_websites(db: Session, user_id: int) -> list[BusinessProfile]`:
   - Return all profiles owned by `user_id` with child tables loaded.
3. `update_business_profile(db: Session, user_id: int, website_id: int, payload: BusinessProfileUpdate) -> BusinessProfile`:
   - Verify profile exists (404) and `profile.user_id == user_id` (403).
   - Update scalar fields, normalize map link, and replace/sync child rows cleanly.
   - NOTE (Step 6): Post-publish edits must immediately reflect on `/site/{slug}`!
     (Do NOT enforce monthly cooldown logic for this assessment.)
4. `delete_business_profile(db: Session, user_id: int, website_id: int) -> None`:
   - Verify ownership and delete.
"""
