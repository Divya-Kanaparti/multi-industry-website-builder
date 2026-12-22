"""
Order & Mock Checkout Router (app/routers/orders.py)
Owner: Member 3 (Backend & APIs)

Routes (prefix `/api/orders`, Protected via `Depends(get_current_user)`):
- `POST /api/orders/checkout` -> record mock payment (`paid`) & generate unique `/site/{slug}`
- `GET  /api/orders/my`       -> return user's order/payment history

TODO: Wire `APIRouter(prefix="/api/orders", tags=["Orders"])` to `order_service`.
"""
