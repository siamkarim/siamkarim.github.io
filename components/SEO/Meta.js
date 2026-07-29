import React from 'react'
import Head from 'next/head';

export default function Meta() {
    return (
        <Head>
           /* Primary Meta Tags */
            <title>Saium Hossain Portfolio - Backend Software Engineer</title>
            <meta charSet="utf-8" />
            <meta name="title" content="Saium Hossain Portfolio - Backend Software Engineer" />
            <meta name="description"
                content="Saium Hossain's personal portfolio website built with an Ubuntu-inspired theme using Next.js and Tailwind CSS." />
            <meta name="author" content="Saium Hossain" />
            <meta name="keywords"
                content="Saium Hossain, portfolio, backend developer, python developer, django, fastapi, ubuntu portfolio, Next.js, Tailwind CSS" />
            <meta name="robots" content="index, follow" />
            <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
            <meta name="language" content="English" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="theme-color" content="#E95420" />

            /* Search Engine */
            <meta name="image" content="images/logos/fevicon.png" />
            /* Schema.org for Google */
            <meta itemProp="name" content="Saium Hossain Portfolio - Backend Software Engineer" />
            <meta itemProp="description"
                content="Saium Hossain's Personal Portfolio Website. Built with an Ubuntu-inspired theme using Next.js and Tailwind CSS." />
            <meta itemProp="image" content="images/logos/fevicon.png" />
            /* Twitter */
            <meta name="twitter:card" content="summary" />
            <meta name="twitter:title" content="Saium Hossain Portfolio - Backend Software Engineer" />
            <meta name="twitter:description"
                content="Saium Hossain's personal portfolio website built with an Ubuntu-inspired theme using Next.js and Tailwind CSS." />
            <meta name="twitter:site" content="siamkarim" />
            <meta name="twitter:creator" content="siamkarim" />
            <meta name="twitter:image:src" content="images/logos/logo_1024.png" />
            /* Open Graph general (Facebook, Pinterest & Google+) */
            <meta name="og:title" content="Saium Hossain Portfolio - Backend Software Engineer" />
            <meta name="og:description"
                content="Saium Hossain's personal portfolio website built with an Ubuntu-inspired theme using Next.js and Tailwind CSS." />
            <meta name="og:image" content="images/logos/logo_1200.png" />
            <meta name="og:url" content="https://siamkarim.github.io/" />
            <meta name="og:site_name" content="Saium Hossain Personal Portfolio" />
            <meta name="og:locale" content="en_IN" />
            <meta name="og:type" content="website" />

            <link rel="icon" href="images/logos/fevicon.png" />
            <link rel="apple-touch-icon" href="images/logos/logo.png" />
            <link rel="preload" href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap" as="style" />
            <link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap" rel="stylesheet"></link>
        </Head>
    )
}
