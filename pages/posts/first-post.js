// Import the Head component from Next.js, which allows you to modify the <head> of the HTML page
import Head from 'next/head';

// Import the Link component from Next.js, which enables client-side navigation between pages
import Link from 'next/link';

// Import the Script component from Next.js (used for adding external scripts if needed)
import Script from 'next/script';

// Import the Layout component from your components folder (used to wrap the page with consistent layout)
import Layout from '../../components/layout';

// Define and export the FirstPost page as a default export
export default function FirstPost() {
    // Return the JSX (HTML-like structure) that defines what the page looks like
    return (
      <>
        {/* Use the Head component to set the page title in the browser tab */}
        <Head>
          <title>First Post</title>
        </Head>

        {/* Main heading of the page */}
        <h1>First Post</h1>

        {/* Subheading with a link to navigate back to the home page */}
        <h2>
          <Link href="/">← Back to home</Link>
        </h2>
      </>
    );
}
