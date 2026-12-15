# Polaris Journey

Polaris Global Store – React Homepage Development

Reference Website

Use the following website as the reference for the homepage structure:

https://www.eddies.com/

The goal is not to create an exact copy of the design, but to recreate the entire homepage experience, content hierarchy, and shopping flow while using Polaris Global Store branding and a premium Canadian identity.

Objective

Develop a fully responsive React homepage for Polaris Global Store, inspired by the Eddie's homepage.

The website should feel like a modern Canadian outdoor, lifestyle, and sporting goods store.

Use modern React architecture with reusable components, clean code, and scalable folder structure.

AI Development Requirement

You may use any AI coding assistant, including:

Lovable

Cursor

Codex

Claude Code

GitHub Copilot

Windsurf

Bolt

Any similar AI development tool

Use AI to speed up development while ensuring the final code is clean and production-ready.

Homepage Structure

Replicate every homepage section from the reference website in the same sequence.

Maintain the overall shopping journey.

Example flow:

Announcement Bar

Header

Search

Navigation

Mega Menu

Hero Banner / Carousel

Featured Categories

Shop By Collection

Featured Products

New Arrivals

Best Sellers

Promotional Banner

Brand Logos

Seasonal Collection

Category Grid

Product Slider

Newsletter Signup

Trust Icons

Footer

Do not skip any section that appears on the reference homepage.

The visual style may differ, but the content flow should remain the same.

Canadian Theme

The website should immediately feel like a Canadian eCommerce brand.

Use a modern Canadian-inspired design language.

Primary Colors

Red (#D52B1E)

White (#FFFFFF)

Dark Charcoal (#1E1E1E)

Forest Green (#1B5E20)

Light Gray (#F8F8F8)

Canadian Visual Identity

Incorporate subtle Canadian elements throughout the UI.

Examples:

Maple Leaf accents

Mountain-inspired backgrounds

Forest imagery

Lake photography

Winter lifestyle visuals

Canadian outdoor adventure theme

Hiking

Camping

Fishing

Winter sports

Family outdoor lifestyle

Use maple leaf icons as decorative design elements instead of overusing flags.

Maintain a clean premium aesthetic.

Branding

Replace every occurrence of:

Eddie's

Eddie Bauer

Existing logos

Existing branding

with

Polaris Global Store

Create a professional logo using typography and a minimalist maple leaf mark.

Homepage Content

Use the same content categories as the reference site.

Examples:

Outdoor Gear

Camping Equipment

Winter Collection

Jackets

Hiking

Footwear

Travel Accessories

Fitness

Sports Equipment

Bags

Home Essentials

Match the same number of categories shown on the homepage.

Promotional Sections

Recreate every promotional block from the reference website.

Examples:

Seasonal Sale

Summer Collection

Up to 50% OFF

Shop Now

Winter Essentials

Stay Warm This Season

Premium Canadian Outerwear

Explore Collection

Outdoor Adventure

Everything You Need For Your Next Trip

Shop Camping

Hiking Collection

Designed for Canadian Trails

Shop Now

Family Collection

Adventure Together

Explore Collection

Product Sections

Replicate every product slider shown on the homepage.

Examples:

Best Sellers

New Arrivals

Trending Products

Staff Picks

Recommended

Outdoor Essentials

Featured Gear

Winter Favorites

Every slider should load products dynamically.

Product Data

Create only one JSON file.

src/data/storeData.json


Store all product information inside this file.

Each product should include:

id

name

subtitle

category

collection

price

comparePrice

badge

description

images

hoverImage

variants

colors

sizes

stock

SKU

rating

totalReviews

tags

featured

bestseller

newArrival

recommended

Every product section on the homepage must read from this JSON file.

Do not hardcode product cards.

Hardcoded Content

The following may be hardcoded:

Header

Navigation

Mega Menu

Hero banners

Promotional banners

Categories

Newsletter

Footer

Trust section

Service icons

Only product information should come from the JSON file.

React Architecture

Organize the project into reusable components.

Example structure:

src/
│
├── components/
│   ├── Header/
│   ├── AnnouncementBar/
│   ├── Hero/
│   ├── CategoryGrid/
│   ├── ProductSlider/
│   ├── ProductCard/
│   ├── PromoBanner/
│   ├── BrandSlider/
│   ├── Newsletter/
│   ├── TrustSection/
│   ├── Footer/
│
├── data/
│   └── storeData.json
│
├── pages/
│   └── Home.jsx
│
├── hooks/
├── utils/
├── assets/


Responsive Design

The website must be optimized for:

Desktop

Laptop

Tablet

Mobile

Requirements:

Responsive navigation

Mobile drawer menu

Responsive hero banners

Responsive product sliders

Touch-friendly controls

Proper spacing

Flexible grid layouts

Lazy loading where appropriate

UI Features

Include:

Sticky header

Search bar

Mega menu

Wishlist icon

Cart icon

Account icon

Product hover effects

Image swap on hover

Quick View button

Add to Cart button

Sale badges

Rating stars

Discount labels

Newsletter signup

Trust badges

Social media footer

Performance

Component-based architecture

Lazy loading

Optimized images

Clean React state management

Reusable components

Minimal code duplication

Code Quality

The final project should be:

Clean

Modular

Well commented

Easily maintainable

Production-ready

Scalable

Deliverables

The completed homepage should include:

Every homepage section from the reference website

Canadian-themed visual identity

Polaris Global Store branding

Fully responsive layout

Dynamic product sections powered by storeData.json

Reusable React components

Modern, premium UI inspired by Canadian outdoor retail brands

Pixel-consistent section order matching the reference while using an original visual design

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://polaris-northern-spark.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c751bc0f-5362-48d6-8490-9addf661499d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
