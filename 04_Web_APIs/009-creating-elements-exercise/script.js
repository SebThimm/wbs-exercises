// ### DOM API: Creating Elements

// ## Objective

// In this exercise, you will use JavaScript to create a complete web page from scratch.

// You'll dynamically generate all the HTML content and apply CSS styles using JavaScript's element.style property.

// ## Instructions

// 1. Create the HTML Structure:
//    * Create a header element with a nav inside it.
//    * Inside the nav, create an a element with the class logo and the text "Coffee Shop".
//    * Create a ul element with the class nav-list. Inside the ul, create four li elements with the class nav-item, each containing an a element with text "Home", "Menu", "About", and "Contact".

// 2. Create the Hero Section:
//    * Create a section element with the class hero.
//    * Inside the hero, create a div with the class hero-content.
//    * Inside the div, create an h1 element with the text "Welcome to Our Coffee Shop".
//    * Add a p element with the text "Enjoy the best coffee in town."
//    * Add an a element with the class btn and the text "Explore Our Menu".

// 3. Create the Footer:
//    * Create a footer element with the class footer.
//    * Inside the footer, create a p element with the text "© 2024 Coffee Shop. All rights reserved.".

// 4. Apply CSS Styles Using JavaScript:
//    * Use JavaScript to apply the following CSS styles to the elements using element.style:
//    * .header: background-color: #fff, box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), padding: 1rem 0.
//    * .nav: display: flex, justify-content: space-between, align-items: center, max-width: 1200px, margin: 0 auto, padding: 0 1rem.
//    * .logo: font-size: 1.5rem, font-weight: bold, color: #333, text-decoration: none.
//    * .nav-list: display: flex, list-style: none.
//    * .nav-item: margin-left: 1.5rem.
//    * .nav-item a: text-decoration: none, color: #333, font-weight: bold.
//    * .hero: height: 560px, background: url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=640&h=853&dpr=1") no-repeat center center/cover, color: #fff.
//    * .hero-content: max-width: 600px, height: 100%, display: flex, flex-direction: column, justify-content: space-around, align-items: center, text-align: center.
//    * .hero-content h1: font-size: 2.5rem, margin-bottom: 1rem.
//    * .hero-content p: font-size: 1.2rem, margin-bottom: 2rem.
//    * .btn: background-color: #333, color: #fff, padding: 0.75rem 1.5rem, text-decoration: none, border-radius: 5px, transition: background-color 0.3s ease.
//    * .btn:hover: background-color: #555. (tip: you can set a mouseover and a mouseout event for this)
//    * .footer: background-color: #333, color: #fff, text-align: center, padding: 1rem 0, margin-top: auto.

// Now, is this practical? Certainly not! But you gotta learn and get comfortable with the DOM API ❤️

const header = document.createElement('header');
header.className = 'header';
header.style.backgroundColor = '#fff';
header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
header.style.padding = '1rem 0';

const navigation = document.createElement('nav');
navigation.className = 'nav';
navigation.style.display = 'flex';
navigation.style.justifyContent = 'space-between';
navigation.style.alignItems = 'center';
navigation.style.maxWidth = '1200px';
navigation.style.margin = '0 auto';
navigation.style.padding = '0 1rem';


const logo = document.createElement('a');
logo.className = 'logo';
logo.textContent = 'Coffee Shop';
logo.style.fontSize = '1.5rem';
logo.style.fontWeight = 'bold';
logo.style.color = '#333';
logo.style.textDecoration = 'none';

const linkTexts = ['Home', 'Menu', 'About', 'Contact'];

const navList = document.createElement('ul');
navList.className = 'nav-list';
navList.style.display = 'flex';
navList.style.listStyle = 'none';

for (const item of linkTexts) {
    const listItem = document.createElement('li');
    listItem.className = 'nav-item';
    listItem.style.marginLeft = '1.5rem';
    const anchor = document.createElement('a');
    anchor.textContent = item;
    anchor.href = '#';
    anchor.style.textDecoration = 'none';
    anchor.style.color = '#333';
    anchor.style.fontWeight = 'bold';
    listItem.append(anchor);
    navList.append(listItem);
}

navigation.append(logo);
navigation.append(navList);
header.append(navigation);
document.body.append(header);


const hero = document.createElement('section');
hero.className = 'hero';
hero.style.height = '560px';
hero.style.background = 'url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=640&h=853&dpr=1") no-repeat center center/cover';
hero.style.color = '#fff';

const heroContent = document.createElement('div');
heroContent.className = 'hero-content';
heroContent.style.maxWidth = '600px';
heroContent.style.height = '100%';
heroContent.style.display = 'flex';
heroContent.style.flexDirection = 'column';
heroContent.style.justifyContent = 'space-around';
heroContent.style.alignItems = 'center';
heroContent.style.textAlign = 'center';

const heroTitle = document.createElement('h1');
heroTitle.textContent = 'Welcome to Our Coffee Shop';
heroTitle.style.fontSize = '2.5rem';
heroTitle.style.marginBottom = '1rem';

const heroText = document.createElement('p');
heroText.textContent = 'Enjoy the best coffee in town.';
heroText.style.fontSize = '1.2rem';
heroText.style.marginBottom = '2rem';

const btn = document.createElement('a');
btn.className = 'btn';
btn.textContent = 'Explore Our Menu';
btn.href = '#';
btn.style.backgroundColor = '#333';
btn.style.color = '#fff';
btn.style.padding = '0.75rem 1.5rem';
btn.style.textDecoration = 'none';
btn.style.borderRadius = '5px';
btn.style.transition = 'background-color 0.3s ease';
btn.addEventListener('mouseover', () => {
    btn.style.backgroundColor = '#555';
});
btn.addEventListener('mouseout', () => {
    btn.style.backgroundColor = '#333';
});


heroContent.append(heroTitle, heroText, btn);
hero.append(heroContent);
document.body.append(hero);


const footer = document.createElement('footer');
footer.className = 'footer';
footer.style.backgroundColor = '#333';
footer.style.color = '#fff';
footer.style.textAlign = 'center';
footer.style.padding = '1rem 0';
footer.style.marginTop = 'auto';

const footerText = document.createElement('p');
footerText.textContent = '© 2024 Coffee Shop. All rights reserved.';

footer.append(footerText);
document.body.append(footer);
document.body.style.display = 'flex';
document.body.style.flexDirection = 'column';
document.body.style.minHeight = '100vh';