// Import Head component from Next.js to modify the <head> of the HTML page
import Head from 'next/head';

// Import Layout component and siteTitle from your components folder
// Layout is used to wrap the page with a consistent layout
// siteTitle is a variable you can use for the page title
import Layout, { siteTitle } from '../components/layout';

// Import CSS module for utility styles (scoped CSS)
// utilStyles.headingMd is a class defined in utils.module.css
import utilStyles from '../styles/utils.module.css';

// Define and export the Home page as a default export
export default function Home() {
  // Return the JSX structure that defines the content of the page
  return (
    // Wrap the page with the Layout component
    // The `home` prop can be used inside Layout to change layout behavior for the homepage
    <Layout home>

      {/* Use the Head component to set the <title> of the page dynamically */}
      <Head>
        <title>{siteTitle}</title>
      </Head>

      {/* Main content section */}
      {/* Apply a CSS class from the imported module for styling */}
      <section className={utilStyles.headingMd}>
        {/* Paragraph introducing the site */}
        <p>Just a student trying to be better for his family's sake.</p>

        {/* Paragraph with a link to cute cats */}
        <p>
          (I'm still learning so here's some cats to make you smile{' '}
          <a href="https://www.google.com/search?newwindow=1&sca_esv=2478831d59ed7024&udm=2&sxsrf=AE3TifPmfZZUiAc9G1n3DJTDaYwl5kNIVw:1758767741200&q=cute+cats&spell=1&sa=X&ved=2ahUKEwj6stOz8PKPAxX8CTQIHT-WJPsQBSgAegQIChAB&biw=1470&bih=797&dpr=2">Cheers!</a>.)
        </p>
      </section>
    </Layout>
  );
}
