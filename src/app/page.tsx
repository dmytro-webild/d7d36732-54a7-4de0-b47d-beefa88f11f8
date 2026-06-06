"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Star, ShoppingCart, Clock } from "lucide-react";

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="mediumSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="ZINGER"
          navItems={[
            { name: "Home", id: "#home" },
            { name: "About", id: "#about" },
            { name: "Menu", id: "#menu" },
            { name: "Dishes", id: "#dishes" },
            { name: "Testimonials", id: "#testimonials" },
            { name: "FAQ", id: "#faq" },
            { name: "Contact", id: "#contact" }
          ]}
          button={{ text: "Order Now", href: "#contact" }}
        />
      </div>

      <div id="home" data-section="home">
        <HeroOverlayTestimonial
          title="Crispy Perfection, Luxury Speed, Pure Zinger"
          description="Experience fast food reimagined as cinema—where every bite is crafted with Hollywood-level precision and served until 4 AM. From our kitchen to your table in Bani Mazar, Minya: premium ingredients, unforgettable taste, always fresh."
          buttons={[
            { text: "Order Now", href: "#contact" }
          ]}
          testimonials={[
            { name: "Ahmed Kamal", title: "Cinematic Culinary Journey", quote: "Zinger isn't just fast food; it's a cinematic culinary journey! Every dish is a masterpiece, and the late-night service is a game-changer.", role: "Food Critic", imageSrc: "http://img.b2bpic.net/free-photo/stylish-smiling-woman-colorful-outfit-retro-vintage-50-s-cafe-dancing-wearing-jacket-blue-skirt-red-shirt-sunglasses-having-fun-cheerful-mood_285396-10388.jpg", imageAlt: "Ahmed Kamal" },
            { name: "Sara Ali", title: "Premium Quality Fast Food", quote: "The quality here is beyond expectations for fast food. You can taste the premium ingredients. My family absolutely loves their variety!", role: "Family Foodie", imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-blonde-gardener-woman-uniform-wearing-hat-holding-pepper-near-mouth-looking-it-getting-ready-bite-it-keeping-hand-waist_141793-114974.jpg", imageAlt: "Sara Ali" },
            { name: "Youssef Ibrahim", title: "Best Late-Night Cravings", quote: "Finally, a place that gets it! Delicious food, speedy service, and open until 4 AM. Zinger is my go-to for late-night cravings.", role: "Night Owl", imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-man-with-piercing-ears-nose-holding-slice-orange-front-his-eyes-against-grey-background_23-2148121841.jpg", imageAlt: "Youssef Ibrahim" },
            { name: "Laila Hassan", title: "Perfect for Family Gatherings", quote: "Perfect for family gatherings! Everyone finds something they love, and the portions are generous. Truly a premium experience without the premium price.", role: "Homemaker", imageSrc: "http://img.b2bpic.net/free-photo/outdoor-summer-portrait-debonair-good-looking-woman-stylish-pink-jacket_273443-4519.jpg", imageAlt: "Laila Hassan" },
            { name: "Khaled Mansour", title: "Exceptional Flavor Profiles", quote: "I'm always searching for quality, and Zinger delivers. The attention to detail and flavor profiles are exceptional. Highly recommend!", role: "Gourmet Hunter", imageSrc: "http://img.b2bpic.net/free-photo/african-american-chef-holds-laptop-researching-recipes-restaurant-kitchen_482257-121138.jpg", imageAlt: "Khaled Mansour" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/delicious-sandwich-fries-arrangemetn_23-2149235927.jpg"
          imageAlt="Crispy Zinger food plate with cinematic lighting"
          showBlur={true}
          useInvertedBackground={false}
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/smiling-man-with-shopping-bags_329181-5055.jpg", alt: "Customer 1" },
            { src: "http://img.b2bpic.net/free-photo/beautiful-young-female-with-hair-bun-having-joyful-look-smiling-cheerfully-happy-with-some-positive-news_273609-9042.jpg", alt: "Customer 2" },
            { src: "http://img.b2bpic.net/free-photo/smiling-young-man-holding-take-away-coffee-slice-tasty-pizza-having-snack-wearing-maroon-t-shirt_176532-10198.jpg", alt: "Customer 3" },
            { src: "http://img.b2bpic.net/free-photo/chef-with-fruits-vegetables_23-2148145580.jpg", alt: "Customer 4" }
          ]}
          avatarText="Loved by over 200,000 customers in Minya."
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Our Story"
          title="Redefining Luxury Fast Food"
          description="At ZINGER, we blend the art of cinematic presentation with the speed of premium fast food. Every dish is a star, meticulously prepared with the freshest ingredients and served with unparalleled flair."
          subdescription="Located in Bani Mazar, Minya, we cater to discerning palates, offering an unforgettable dining experience from our kitchen to your table, or on the go, until 4 AM. Discover the ZINGER difference, where taste meets spectacle."
          icon={Star}
          imageSrc="http://img.b2bpic.net/free-photo/two-men-cafe_23-2147775893.jpg"
          imageAlt="Luxury ZINGER restaurant interior with elegant ambiance"
          mediaAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardTwentyEight
          tag="Culinary Stars"
          title="A Taste of Hollywood in Every Bite"
          description="From our signature crispy chicken to gourmet burgers, authentic Italian pasta, and freshly baked pizzas, our diverse menu is crafted to delight every palate. Experience the ZINGER difference with every exquisite dish."
          features={[
            { id: "crispy-chicken", title: "Signature Crispy Chicken", subtitle: "Our secret recipe, perfectly fried to golden perfection, every time.", category: "Fast Food Classic", value: "Top Seller" },
            { id: "gourmet-burgers", title: "Artisan Gourmet Burgers", subtitle: "Premium beef patties, fresh buns, and chef-curated toppings for a rich experience.", category: "Burger Collection", value: "New & Popular" },
            { id: "italian-pasta", title: "Authentic Italian Pasta", subtitle: "Hand-crafted pasta dishes, rich sauces, and fresh ingredients straight from Italy.", category: "Global Flavors", value: "Chef's Pick" },
            { id: "fresh-pizzas", title: "Stone-Baked Fresh Pizzas", subtitle: "Crispy crusts, savory sauces, and generous toppings, baked to order.", category: "Pizza Corner", value: "Family Favorite" },
            { id: "family-meals", title: "Curated Family Meals", subtitle: "Generous portions designed for sharing, perfect for any gathering.", category: "Group Dining", value: "Best Value" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="dishes" data-section="dishes">
        <ProductCardTwo
          tag="Our Blockbusters"
          title="Explore Our Masterpieces"
          description="Dive into our curated selection of premium fast food, each a testament to quality and taste. From our crispy chicken to gourmet burgers, find your next favorite cinematic dish."
          products={[
            { id: "chicken-sandwich", brand: "ZINGER", name: "Signature Crispy Chicken Sandwich", price: "EGP 75", rating: 5, reviewCount: "1,200", imageSrc: "http://img.b2bpic.net/free-photo/grilled-beef-burger-ciabatta-bun-homemade-generated-by-ai_188544-21445.jpg", imageAlt: "Signature Crispy Chicken Sandwich" },
            { id: "double-burger", brand: "ZINGER", name: "Hollywood Double Burger", price: "EGP 90", rating: 5, reviewCount: "950", imageSrc: "http://img.b2bpic.net/free-photo/meat-burger-served-with-french-fries-mayonnaise_140725-6709.jpg", imageAlt: "Hollywood Double Burger" },
            { id: "family-feast", brand: "ZINGER", name: "The Director's Family Feast", price: "EGP 250", rating: 5, reviewCount: "700", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-american-food-with-copy-space_23-2148454886.jpg", imageAlt: "The Director's Family Feast" },
            { id: "mozzarella-sticks", brand: "ZINGER", name: "Golden Mozzarella Sticks", price: "EGP 45", rating: 4, reviewCount: "1,500", imageSrc: "http://img.b2bpic.net/free-photo/fork-holding-food-croquette_23-2149202647.jpg", imageAlt: "Golden Mozzarella Sticks" },
            { id: "coleslaw", brand: "ZINGER", name: "Fresh Garden Coleslaw", price: "EGP 30", rating: 4, reviewCount: "800", imageSrc: "http://img.b2bpic.net/free-photo/side-view-from-afar-plate-fork-bottle-oil-dish-checkered-tablecloth-fork-table_140725-111343.jpg", imageAlt: "Fresh Garden Coleslaw" },
            { id: "milkshake", brand: "ZINGER", name: "Velvet Dream Milkshake", price: "EGP 55", rating: 5, reviewCount: "1,100", imageSrc: "http://img.b2bpic.net/free-photo/caramel-ring-milkshake-wooden-plate-with-book_114579-24205.jpg", imageAlt: "Velvet Dream Milkshake" }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          tag="Our Accolades"
          title="Excellence in Every Detail"
          description="Our commitment to quality, speed, and customer satisfaction shines through. We're proud to be a top-rated luxury fast food destination in Minya."
          metrics={[
            { id: "rating", value: "4.2★", title: "Average Customer Rating", description: "Consistently high praise for taste, service, and ambiance.", icon: Star },
            { id: "orders", value: "200K+", title: "Orders Served Annually", description: "Delivering crispy perfection to thousands of satisfied customers.", icon: ShoppingCart },
            { id: "hours", value: "Until 4 AM", title: "Late-Night Service", description: "Your luxury fast food cravings, satisfied even in the early hours.", icon: Clock }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="depth-3d"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          tag="Rave Reviews"
          title="What Our Guests Are Saying"
          description="Hear from our delighted customers who've experienced the ZINGER difference. Their words affirm our dedication to crispy perfection, luxury speed, and unforgettable taste."
          testimonials={[
            { id: "testimonial-card-one-1", name: "Nour Sayed", role: "Marketing Manager", title: "Impressed with Quality", quote: "ZINGER's quality and service are exceptional. A true standout in fast food!", imageSrc: "http://img.b2bpic.net/free-photo/delicious-corn-dog-meal_52683-86633.jpg", imageAlt: "Customer eating crispy chicken" },
            { id: "testimonial-card-one-2", name: "Tarek Hassan", role: "Software Engineer", title: "Speedy & Delicious", quote: "As an engineer, I appreciate efficiency. ZINGER delivers delicious food with luxury speed!", imageSrc: "http://img.b2bpic.net/free-photo/close-up-burger-ingredients-cutting-board_23-2148235076.jpg", imageAlt: "Gourmet burger" },
            { id: "testimonial-card-one-3", name: "Fatma Mahmoud", role: "University Student", title: "My Study Break Go-To", quote: "Perfect for late-night study sessions! Fresh, tasty, and open until 4 AM. A lifesaver!", imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-with-dough-pasta-dish-dark-surface-color-meal-pasta-dish_140725-82184.jpg", imageAlt: "Italian pasta dish" },
            { id: "testimonial-card-one-4", name: "Karim Adel", role: "Business Owner", title: "A Business Lunch Favorite", quote: "ZINGER offers premium fast food ideal for quick business lunches. My team loves it.", imageSrc: "http://img.b2bpic.net/free-photo/delicious-epic-food-presentation_23-2151888644.jpg", imageAlt: "Freshly baked pizza" },
            { id: "testimonial-card-one-5", name: "Mona El-Said", role: "Homemaker", title: "Family's New Favorite", quote: "The family meals are fantastic and cater to everyone's tastes. ZINGER has become our go-to for family dinners.", imageSrc: "http://img.b2bpic.net/free-photo/high-angle-french-fries-paper-with-sauce_23-2148701493.jpg", imageAlt: "Golden french fries" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          tag="Your Questions, Answered"
          title="Got a Burning Question?"
          description="Find quick answers to common inquiries about ZINGER's menu, service, and our unique dining experience. If you can't find what you're looking for, our team is ready to assist."
          faqs={[
            { id: "1", title: "What are your operating hours?", content: "ZINGER is open daily from 10 AM to 4 AM, offering both dine-in, drive-through, and delivery services for your convenience, even late at night." },
            { id: "2", title: "Do you offer vegetarian or vegan options?", content: "While our specialty is luxury fast food, we do offer a selection of vegetarian side dishes and can customize certain items upon request. Please ask our staff for details." },
            { id: "3", title: "Can I place an order for delivery online?", content: "Yes, you can easily place your order for delivery directly through our website or via our mobile app for a seamless experience. We also offer real-time tracking." },
            { id: "4", title: "What makes ZINGER 'ultrapremium'?", content: "Our commitment to ultrapremium stems from sourcing high-quality ingredients, meticulous culinary craftsmanship, cinematic food presentation, and exceptional customer service, all within a luxury fast-food setting." },
            { id: "5", title: "Do you have options for large groups or catering?", content: "Absolutely! ZINGER offers a variety of family meals and can accommodate larger catering orders for events and gatherings. Please contact us directly to discuss your needs." }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Taste the Future of Fast Food"
          description="Ready for a ZINGER experience? Connect with us for orders, catering, or any inquiries. Our team in Bani Mazar is eager to serve you with Hollywood-caliber speed."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Full Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number", required: false }
          ]}
          textarea={{ name: "message", placeholder: "Your Message or Inquiry", rows: 4, required: true }}
          buttonText="Send Message"
          imageSrc="http://img.b2bpic.net/free-photo/terrace-hotel-stuffed-with-soft-furnitures-green-space_114579-2724.jpg"
          imageAlt="ZINGER restaurant exterior at night"
          mediaPosition="right"
          mediaAnimation="opacity"
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/fuzzy-restaurant-with-chef-working_1203-1072.jpg"
          imageAlt="Abstract background of food ingredients"
          logoText="ZINGER"
          columns={[
            { title: "Company", items: [{ label: "About Us", href: "#about" }, { label: "Careers", href: "#" }, { label: "Press", href: "#" }] },
            { title: "Menu", items: [{ label: "Our Dishes", href: "#dishes" }, { label: "Specials", href: "#menu" }, { label: "Catering", href: "#contact" }] },
            { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact Us", href: "#contact" }, { label: "Privacy Policy", href: "#" }] },
            { title: "Connect", items: [{ label: "Facebook", href: "https://facebook.com/zinger" }, { label: "Instagram", href: "https://instagram.com/zinger" }, { label: "Twitter", href: "https://twitter.com/zinger" }] }
          ]}
          copyrightText="© 2024 ZINGER. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
