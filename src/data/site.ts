import type { SiteData } from "@/types/site";

export const siteData: SiteData = {
  businessName: "Peaches and Clean LLC",
  category: "Cleaning Service",
  phone: "501-383-9311",
  phoneHref: "tel:+15013839311",
  email: "peachesandclean25@gmail.com",
  emailHref: "mailto:peachesandclean25@gmail.com",
  location: "Searcy, Arkansas",
  serviceRadius: "Within roughly a 3 hour radius of Searcy",
  followers: "204 followers",
  reviews: "3 Reviews",

  nav: [
    { label: "Services", href: "#services" },
    { label: "Recent Work", href: "#work" },
    { label: "Referral Discount", href: "#referral" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Upcoming Licensed Cleaning Service",
    title: "Cleaning, organizing, and decluttering help across Central Arkansas.",
    description:
      "Peaches and Clean LLC is based in Searcy, Arkansas, helping with cleaning, organizing, decluttering, and home cleaning needs within roughly a three-hour radius. No job too big or too small.",
    primaryCta: "Text / Call for a Free Estimate",
    secondaryCta: "View Recent Work",
  },

  trust: [
    "42+ Consistent Jobs",
    "Referral Discount Available",
    "Serving Within 3 Hours of Searcy",
    "Cleaning, Organizing & Decluttering",
  ],

  stats: [
    {
      value: "42+",
      label: "Consistent cleaning jobs",
    },
    {
      value: "25%",
      label: "Off after a client's 3rd referral",
    },
    {
      value: "3 hour radius",
      label: "Service range around Searcy",
    },
  ],

  services: [
    {
      title: "Home Cleaning",
      description:
        "Cleaning help for homes that need a fresh reset, a brighter space, or steady help keeping things cleaned up.",
    },
    {
      title: "Organizing",
      description:
        "Help getting spaces back in order so rooms, closets, storage areas, and everyday home spaces feel easier to manage.",
    },
    {
      title: "Decluttering",
      description:
        "Decluttering help for areas that have piled up, gotten hard to use, or need a cleaner, more open feel.",
    },
    {
      title: "Basement Cleaning",
      description:
        "Cleaning support for larger spaces like basements, storage areas, and home spaces that need a deeper cleanup.",
    },
  ],

  serviceAreas: [
    "Searcy, AR",
    "Conway, AR",
    "Batesville, AR",
    "Sherwood, AR",
    "Heber Springs, AR",
    "Surrounding Central Arkansas areas",
  ],

  recentWork: {
    eyebrow: "Recent Work",
    title: "Cleaning, organizing, and decluttering projects.",
    text:
      "From home needs to reorganizing and decluttering, Peaches and Clean LLC helps take care of the spaces that need attention.",
    images: [
      {
        src: "/images/work/basement-clean-1.jpg",
        alt: "Basement cleaning work by Peaches and Clean LLC",
        label: "Basement cleaning",
      },
 {
  src: "/images/work/kitchen-clean-1.jpg",
  alt: "Kitchen cleaning work by Peaches and Clean LLC",
  label: "Home cleaning needs",
},
{
  src: "/images/work/kitchen-clean-2.jpg",
  alt: "Clean kitchen space by Peaches and Clean LLC",
  label: "Cleaning, organizing, and home needs",
},
      {
        src: "/images/work/declutter-bedroom-1.jpg",
        alt: "Reorganizing and decluttering work by Peaches and Clean LLC",
        label: "Reorganize and declutter",
      },
    ],
  },

  beforeAfter: {
    eyebrow: "Before & After",
    title: "A cleaner space without the stress.",
    text:
      "Peaches and Clean LLC tackles cleaning, organizing, and decluttering needs, whether the job is big, small, or somewhere in between.",
    items: [
      {
        title: "Basement Cleaning",
        text:
          "A basement cleanup showing the kind of bigger home cleaning project Peaches and Clean LLC can help with.",
        beforeImage: "/images/work/basement-clean-1.jpg",
        afterImage: "/images/work/basement-clean-2.jpg",
      },
      {
        title: "Reorganize and Declutter",
        text:
          "Organizing and decluttering help for home spaces that need to feel easier to use again.",
        beforeImage: "/images/work/declutter-bedroom-1.jpg",
        afterImage: "/images/work/declutter-bedroom-2.jpg",
      },
    ],
  },

  referral: {
    title: "Ask About the Referral Discount",
    description:
      "Referral homes are a big part of Peaches and Clean LLC. After a client's third referral, they offer 25% off the client's next clean.",
  },

  finalCta: {
    eyebrow: "Free Estimate",
    title: "Text or call for cleaning, organizing, and decluttering needs.",
    text:
      "Peaches and Clean LLC helps with home needs within roughly a three-hour radius of Searcy. Reach out by phone or email to ask about availability, service areas, and referral discounts.",
  },

  workImages: [
    {
      src: "/images/work/basement-clean-1.jpg",
      alt: "Basement cleaning work by Peaches and Clean LLC",
    },
    {
      src: "/images/work/basement-clean-2.jpg",
      alt: "Cleaned basement area by Peaches and Clean LLC",
    },
    {
      src: "/images/work/declutter-bedroom-1.jpg",
      alt: "Bedroom reorganizing and decluttering work by Peaches and Clean LLC",
    },
  ],
};