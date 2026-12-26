"""Create the nine application tables.

Revision ID: 0001_initial
Revises: None
"""
from alembic import op
import sqlalchemy as sa

revision = "0001_initial"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.create_table('industry_themes',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('industry_key', sa.String(length=80), nullable=False),
        sa.Column('display_name', sa.String(length=120), nullable=False),
        sa.Column('primary_color', sa.String(length=20), nullable=False),
        sa.Column('secondary_color', sa.String(length=20), nullable=False),
        sa.Column('accent_color', sa.String(length=20), nullable=False),
        sa.Column('banner_image_url', sa.String(length=500), nullable=False),
        sa.Column('font_style', sa.String(length=120), nullable=False),
        sa.Column('icon_set', sa.JSON(), nullable=False),
        sa.UniqueConstraint('industry_key'),
    )

    op.create_table('templates',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('tier_name', sa.String(length=50), nullable=False),
        sa.Column('price', sa.Integer(), nullable=False),
        sa.Column('included_features', sa.JSON(), nullable=False),
        sa.UniqueConstraint('tier_name'),
    )

    op.create_table('users',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('name', sa.String(length=120), nullable=False),
        sa.Column('email', sa.String(length=255), nullable=False),
        sa.Column('password_hash', sa.String(length=255), nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.func.now()),
    )
    op.create_index('ix_users_email', 'users', ['email'], unique=True)

    op.create_table('business_profiles',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('company_name', sa.String(length=200), nullable=False),
        sa.Column('slug', sa.String(length=220), nullable=True),
        sa.Column('tagline', sa.String(length=255), nullable=False),
        sa.Column('industry', sa.String(length=80), nullable=False),
        sa.Column('about_company', sa.Text(), nullable=False),
        sa.Column('logo_url', sa.String(length=500), nullable=True),
        sa.Column('founder_photo_url', sa.String(length=500), nullable=True),
        sa.Column('about_founder', sa.Text(), nullable=True),
        sa.Column('total_projects', sa.Integer(), nullable=False, server_default=sa.text('0')),
        sa.Column('total_clients', sa.Integer(), nullable=False, server_default=sa.text('0')),
        sa.Column('google_map_link', sa.Text(), nullable=True),
        sa.Column('contact_details', sa.JSON(), nullable=False),
        sa.Column('selected_template_id', sa.Integer(), nullable=True),
        sa.Column('is_published', sa.Boolean(), nullable=False, server_default=sa.text('0')),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.func.now()),
        sa.CheckConstraint('total_clients >= 0', name='ck_business_total_clients'),
        sa.CheckConstraint('total_projects >= 0', name='ck_business_total_projects'),
        sa.ForeignKeyConstraint(['selected_template_id'], ['templates.id']),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
    )
    op.create_index('ix_business_profiles_selected_template_id', 'business_profiles', ['selected_template_id'], unique=False)
    op.create_index('ix_business_profiles_slug', 'business_profiles', ['slug'], unique=True)
    op.create_index('ix_business_profiles_user_id', 'business_profiles', ['user_id'], unique=False)

    op.create_table('business_gallery_images',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('website_id', sa.Integer(), nullable=False),
        sa.Column('image_url', sa.String(length=500), nullable=False),
        sa.Column('caption', sa.String(length=255), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=False, server_default=sa.text('0')),
        sa.ForeignKeyConstraint(['website_id'], ['business_profiles.id'], ondelete='CASCADE'),
    )
    op.create_index('ix_business_gallery_images_website_id', 'business_gallery_images', ['website_id'], unique=False)

    op.create_table('business_portfolio',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('website_id', sa.Integer(), nullable=False),
        sa.Column('title', sa.String(length=200), nullable=False),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('image_url', sa.String(length=500), nullable=True),
        sa.Column('project_link', sa.String(length=500), nullable=True),
        sa.Column('sort_order', sa.Integer(), nullable=False, server_default=sa.text('0')),
        sa.ForeignKeyConstraint(['website_id'], ['business_profiles.id'], ondelete='CASCADE'),
    )
    op.create_index('ix_business_portfolio_website_id', 'business_portfolio', ['website_id'], unique=False)

    op.create_table('business_reviews',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('website_id', sa.Integer(), nullable=False),
        sa.Column('client_name', sa.String(length=150), nullable=False),
        sa.Column('role_or_company', sa.String(length=200), nullable=True),
        sa.Column('rating', sa.Integer(), nullable=False),
        sa.Column('comment', sa.Text(), nullable=False),
        sa.CheckConstraint('rating >= 1 AND rating <= 5', name='ck_business_reviews_rating'),
        sa.ForeignKeyConstraint(['website_id'], ['business_profiles.id'], ondelete='CASCADE'),
    )
    op.create_index('ix_business_reviews_website_id', 'business_reviews', ['website_id'], unique=False)

    op.create_table('business_services',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('website_id', sa.Integer(), nullable=False),
        sa.Column('title', sa.String(length=200), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('sort_order', sa.Integer(), nullable=False, server_default=sa.text('0')),
        sa.ForeignKeyConstraint(['website_id'], ['business_profiles.id'], ondelete='CASCADE'),
    )
    op.create_index('ix_business_services_website_id', 'business_services', ['website_id'], unique=False)

    op.create_table('orders_payments',
        sa.Column('id', sa.Integer(), primary_key=True, autoincrement=True, nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('website_id', sa.Integer(), nullable=False),
        sa.Column('template_id', sa.Integer(), nullable=False),
        sa.Column('amount', sa.Integer(), nullable=False),
        sa.Column('payment_status', sa.String(length=30), nullable=False, server_default=sa.text("'pending'")),
        sa.Column('transaction_ref', sa.String(length=120), nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.func.now()),
        sa.CheckConstraint("payment_status IN ('pending', 'paid', 'failed')", name='ck_orders_payments_status'),
        sa.ForeignKeyConstraint(['template_id'], ['templates.id']),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['website_id'], ['business_profiles.id'], ondelete='CASCADE'),
        sa.UniqueConstraint('transaction_ref'),
    )
    op.create_index('ix_orders_payments_template_id', 'orders_payments', ['template_id'], unique=False)
    op.create_index('ix_orders_payments_user_id', 'orders_payments', ['user_id'], unique=False)
    op.create_index('ix_orders_payments_website_id', 'orders_payments', ['website_id'], unique=False)


def downgrade():
    # Dropping each table also removes its indexes and foreign keys.
    op.drop_table('orders_payments')
    op.drop_table('business_services')
    op.drop_table('business_reviews')
    op.drop_table('business_portfolio')
    op.drop_table('business_gallery_images')
    op.drop_table('business_profiles')
    op.drop_table('users')
    op.drop_table('templates')
    op.drop_table('industry_themes')
