"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Clock, Flame, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="FireMa"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="Smoke-Charcoal Shawarma Excellence"
      description="Experience authentic Middle Eastern flavors, slow-cooked to perfection over premium charcoal."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/shaurma-roasted-potatoes-dip-dressing_114579-1139.jpg?_wi=1",
          imageAlt: "Charcoal grilled shawarma",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-cook-removes-from-skewer-tike-kebab-board-with-grilled-chicken-vegetables_141793-3898.jpg?_wi=1",
          imageAlt: "Traditional platter",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-set-table_140725-9332.jpg?_wi=1",
          imageAlt: "Gourmet wrap",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-azerbaijani-lula-kebab-table_140725-865.jpg?_wi=1",
          imageAlt: "Grill ambiance",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-goulash-bread-still-life_23-2149388147.jpg?_wi=1",
          imageAlt: "Fresh sides",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/cafe-interior-with-orange-sofa-three-tables-three-black-chairs_181624-8624.jpg",
          imageAlt: "Chef preparation",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Crafted with Passion"
      description="FireMa specializes in charcoal-cooked chicken and premium smoked shawarma, serving the Houston community with time-honored techniques."
      metrics={[
        {
          value: "473+",
          title: "Happy Reviews",
        },
        {
          value: "4.7",
          title: "Star Rating",
        },
        {
          value: "2AM",
          title: "Late Night",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/seafood-cleaning-process-kitchen_23-2150171387.jpg"
      imageAlt="Chef preparing shawarma"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "FireMa",
          name: "Classic Shawarma Wrap",
          price: "$12",
          rating: 5,
          reviewCount: "124",
          imageSrc: "http://img.b2bpic.net/free-photo/wrap-salad-roll_1339-4155.jpg",
        },
        {
          id: "2",
          brand: "FireMa",
          name: "Smoked Chicken Platter",
          price: "$18",
          rating: 5,
          reviewCount: "89",
          imageSrc: "http://img.b2bpic.net/free-photo/tuscan-panzanella-traditional-italian-salad-with-tomatoes-bread_127032-3586.jpg",
        },
        {
          id: "3",
          brand: "FireMa",
          name: "Charcoal Skewers",
          price: "$15",
          rating: 4,
          reviewCount: "56",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-white-cheese-with-onions-fresh-red-tomatoes-light-surface_140725-19829.jpg",
        },
        {
          id: "4",
          brand: "FireMa",
          name: "Crispy Falafel Plate",
          price: "$11",
          rating: 5,
          reviewCount: "42",
          imageSrc: "http://img.b2bpic.net/free-photo/plate-with-salad-olives_23-2149460156.jpg",
        },
        {
          id: "5",
          brand: "FireMa",
          name: "Tabbouleh Salad",
          price: "$10",
          rating: 4,
          reviewCount: "33",
          imageSrc: "http://img.b2bpic.net/free-photo/appetizers-small-sauce-bowls-containing-marinated-foods-olives-cream-cheese_114579-1540.jpg",
        },
        {
          id: "6",
          brand: "FireMa",
          name: "Baklava Dessert",
          price: "$10",
          rating: 5,
          reviewCount: "129",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-sweet-rolls-coffee-beans-turkish-coffee-stone_114579-43500.jpg",
        },
      ]}
      title="Signature Menu"
      description="Flavorful plates, wraps, and sides cooked to perfection."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Flame,
          title: "Authentic Charcoal Grill",
          description: "Slow-smoked flavors for every bite.",
        },
        {
          icon: Clock,
          title: "Open Late",
          description: "Satisfying cravings until 2 AM daily.",
        },
        {
          icon: Users,
          title: "Family Friendly",
          description: "Kids' menu options for the whole group.",
        },
      ]}
      title="The FireMa Difference"
      description="We take pride in every detail of your dining experience."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "473+",
          title: "Reviews",
          description: "Trusted by locals.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-having-lunch-together-restaurant_23-2150520067.jpg",
        },
        {
          id: "m2",
          value: "24/7",
          title: "Passion",
          description: "Charcoal fueled.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-burnt-paper-with-flames_23-2150104367.jpg",
        },
        {
          id: "m3",
          value: "4.7",
          title: "Quality",
          description: "Excellence rating.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-having-date-together-luxurious-restaurant_23-2150517448.jpg",
        },
      ]}
      title="Our Impact"
      description="Quality you can taste in every serving."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "Amazing Flavor",
          quote: "The charcoal flavor is unbeatable!",
          tag: "Regular",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-people-spending-time-together_23-2149152906.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/shaurma-roasted-potatoes-dip-dressing_114579-1139.jpg?_wi=2",
          imageAlt: "portrait happy customer restaurant",
        },
        {
          id: "t2",
          name: "Mark D.",
          date: "Nov 2023",
          title: "Authentic",
          quote: "Best shawarma I've had in Houston.",
          tag: "Foodie",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-couple-enjoying-cafe-while-talking-waiter_637285-579.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-cook-removes-from-skewer-tike-kebab-board-with-grilled-chicken-vegetables_141793-3898.jpg?_wi=2",
          imageAlt: "portrait happy customer restaurant",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "Dec 2023",
          title: "Great Late Night",
          quote: "Perfect spot for late night dining.",
          tag: "Local",
          avatarSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-hands-holds-two-burgers-blurred-background_169016-43765.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-set-table_140725-9332.jpg?_wi=2",
          imageAlt: "portrait happy customer restaurant",
        },
        {
          id: "t4",
          name: "Chris B.",
          date: "Jan 2024",
          title: "Friendly Staff",
          quote: "Service was quick and very helpful.",
          tag: "Regular",
          avatarSrc: "http://img.b2bpic.net/free-photo/high-angle-man-eating-fast-food_23-2150347937.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-azerbaijani-lula-kebab-table_140725-865.jpg?_wi=2",
          imageAlt: "portrait happy customer restaurant",
        },
        {
          id: "t5",
          name: "Alex K.",
          date: "Feb 2024",
          title: "Highly Recommend",
          quote: "Everything tasted so fresh and hot.",
          tag: "Visitor",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-taking-photos_23-2149250065.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-goulash-bread-still-life_23-2149388147.jpg?_wi=2",
          imageAlt: "portrait happy customer restaurant",
        },
      ]}
      title="Community Love"
      description="What our guests have to say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you offer delivery?",
          content: "Yes, order via our partners for delivery.",
        },
        {
          id: "q2",
          title: "Are you open on holidays?",
          content: "We are open daily, please check our social media.",
        },
        {
          id: "q3",
          title: "Can I book a table?",
          content: "We operate as a casual eatery with open seating.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-thanksgiving-meal-concept_23-2148629583.jpg"
      title="Common Questions"
      description="Learn more about FireMa Smoked Shawarma."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Visit us at 8800 Richmond Ave, Houston, TX 77063. Open until 2 AM daily."
      buttons={[
        {
          text: "Get Directions",
          href: "#",
        },
        {
          text: "Call Now",
          href: "tel:3465689790",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="FireMa"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
