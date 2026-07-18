# Component Library

Version: 1.0

This document defines every reusable UI component available in the product.

Claude should always reuse existing components before creating new ones.

Consistency is more important than creativity.

The objective is to make the application feel like it was designed by a single design team.

---

# Design Principles

Every component must be:

Reusable

Composable

Accessible

Responsive

Consistent

Minimal

Beautiful

Components should solve one problem only.

---

# Page Layout

Every page follows the same structure.

Header

↓

Main Content

↓

Floating Elements (optional)

↓

Bottom Navigation

Spacing between sections must always remain consistent.

---

# Hero Header

Purpose

Introduce the page.

Contains

Title

Subtitle (optional)

Primary Action (optional)

Search (optional)

Never overcrowd the header.

---

# Bottom Navigation

Always visible.

Five items only.

Feed

Discover

Create

Messages

Profile

Requirements

Floating appearance.

Rounded container.

Blurred background.

Soft shadow.

Smooth active indicator.

---

# Search Bar

Large.

Rounded.

Search icon.

Optional filter shortcut.

Placeholder examples:

"What would you like to do today?"

"Search activities"

"Find people"

Supports instant search.

---

# Filter Chip

Rounded pill.

Small icon.

Selected state.

Hover state.

Pressed state.

Disabled state.

Examples

Nearby

Verified

Gym

Movies

Weekend

Football

Coffee

Padel

Photography

---

# Section Header

Contains

Title

Optional subtitle

"See All" action

Used throughout the application.

---

# User Card

Purpose

Represent a person.

Contains

Avatar

Verification Badge

Name

Age

Distance

Community Score

Reliability

Favorite Activity

Primary CTA

Message

Secondary CTA

View Profile

Variants

Compact

Regular

Large

---

# Activity Card

Large cover image.

Activity category.

Title.

Organizer.

Distance.

Available spots.

Date.

Time.

Join button.

Favorite button.

Variants

Horizontal

Vertical

Featured

Compact

---

# Intent Card

Purpose

Show an activity someone wants to do.

Contains

Avatar

Verification

Activity

Preferred date

Preferred location

Participants needed

Community Score

CTA

I'm Interested

Intent cards always expire.

---

# Moment Card

Purpose

Represent completed activities.

Contains

Hero photo

Participants

Activity

Likes

Comments

Date

Location

CTA

View Details

Moments are the primary feed content.

---

# Business Card

Contains

Logo

Cover

Name

Category

Rating

Distance

Upcoming Activity

CTA

View Business

Variants

Compact

Featured

Carousel

---

# Activity Badge

Small colored pill.

Examples

Running

Padel

Movies

Coffee

Chess

Gym

Photography

Board Games

Always includes icon.

---

# Verified Badge

Blue check icon.

Small.

Elegant.

Tooltip

"Identity Verified"

Never oversized.

---

# Community Score Badge

Purple pill.

Contains

Level

Points

Example

Explorer

842 pts

Friendly.

Readable.

---

# Reliability Badge

Emerald pill.

Examples

98% Reliable

Excellent Attendance

Highly Reliable

---

# Statistics Card

Used inside profile.

Examples

Activities

Friends Made

Hosted

Attendance

Contains

Icon

Number

Label

Optional trend

---

# Gallery

Responsive grid.

Rounded photos.

Tap to enlarge.

Smooth transitions.

---

# Review Card

Reviewer

Avatar

Verification

Review

Date

Activity

Rating

Friendly appearance.

---

# Chat Bubble

Two variants

Sent

Received

Supports

Images

Activity Cards

Location Cards

Voice Message UI

Time

Read Status

Reactions

---

# Conversation Preview

Avatar

Verification

Last Message

Time

Unread Count

Activity Icon

Swipe actions optional.

---

# Notification Card

Icon

Title

Description

Time

CTA

Grouped by date.

---

# Business Review

Contains

Avatar

Review

Visited Activity

Date

Rating

Helpful Count

---

# Empty State

Illustration

Headline

Description

Primary CTA

Secondary CTA (optional)

Every empty state encourages action.

---

# Skeleton

Every card requires a matching skeleton.

No generic skeletons.

They should match final layouts.

---

# Toast

Bottom aligned.

Rounded.

Auto dismiss.

Success

Info

Warning

Error

Never intrusive.

---

# Modal

Blurred backdrop.

Rounded corners.

Large touch targets.

Dismiss animation.

---

# Confirmation Dialog

Used before destructive actions.

Contains

Title

Description

Cancel

Confirm

Simple.

Minimal.

---

# Floating Action Button

Used only for

Create Activity

Always visible.

Never used for multiple actions.

---

# Image Carousel

Smooth swipe.

Pagination dots.

Zoom support.

Hero photography.

---

# Profile Header

Large cover image.

Avatar.

Verification.

Community Score.

Reliability.

Bio.

Statistics.

Message Button.

Invite Button.

One of the most polished components.

---

# Business Header

Cover.

Logo.

Rating.

Category.

Followers.

Upcoming Activities.

CTA.

---

# Activity Timeline

Future enhancement.

Displays:

Created

People Joined

Completed

Reviews

Not required in MVP but component should be designed.

---

# Map Preview

Rounded card.

Static map.

Approximate area.

CTA

Open Activity

---

# Review Summary

Average Rating.

Total Reviews.

Community Sentiment.

Progress Bars.

---

# Reusable Rules

Never duplicate components.

If two components are 80% similar:

Merge them.

Prefer variants over new components.

---

# Component Quality Checklist

Every component must have:

Hover State

Pressed State

Loading State

Disabled State

Responsive Layout

Accessible Labels

Dark Mode Support

Light Mode Support

Keyboard Support

Animations

Consistent spacing

Meaningful empty state if applicable

---

# Final Rule

Whenever a new UI element is required:

First ask:

Can an existing component solve this?

If yes:

Reuse it.

If no:

Create a new reusable component and document it.