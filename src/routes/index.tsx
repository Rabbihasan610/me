import { createBrowserRouter, RouterProvider } from "react-router-dom"
import App from "@/App"
import HomePage from "@/pages/home/page"
import ServicePage from "@/pages/services/page"
import ProjectsPage from "@/pages/projects/page"
import ProjectDetailsPage from "@/pages/projects/[slug]/page"
import ConsultingPage from "@/pages/consulting/page"
import SellPage from "@/pages/sell/page"
import BlogPage from "@/pages/blog/page"
import BlogDetailsPage from "@/pages/blog/[slug]/page"
import ContactPage from "@/pages/contact/page"
import ProfilePage from "../pages/me/page"
import HireMePage from "@/pages/hire/page"
import GetQuotePage from "@/pages/quote/page"
import DownloadCvPage from "@/pages/cv/page"

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [{ index: true, element: <HomePage /> }],
    },

    {
        path: "/me",
        element: <App />,
        children: [{ index: true, element: <ProfilePage /> }],
    },

    {
        path: "/services",
        element: <App />,
        children: [{ index: true, element: <ServicePage /> }],
    },

    {
        path: "/projects",
        element: <App />,
        children: [{ index: true, element: <ProjectsPage /> }],
    },
    {
        path: "/projects/:slug",
        element: <App />,
        children: [{ index: true, element: <ProjectDetailsPage /> }],
    },
    {
        path: "/consulting",
        element: <App />,
        children: [{ index: true, element: <ConsultingPage /> }]
    },

    {
        path: "/sell",
        element: <App />,
        children: [{ index: true, element: <SellPage /> }]
    },

    {
        path: "/blog",
        element: <App />,
        children: [{ index: true, element: <BlogPage /> }]
    },
    {
        path: "/blog/:slug",
        element: <App />,
        children: [{ index: true, element: <BlogDetailsPage /> }]
    },

    {
        path: "/contact",
        element: <App />,
        children: [{ index: true, element: <ContactPage /> }]
    },

    {
        path: "/cv",
        element: <App />,
        children: [{ index: true, element: <DownloadCvPage /> }]
    },

    {
        path: "/hire",
        element: <App />,
        children: [{ index: true, element: <HireMePage /> }]
    },

    {
        path: "/quote",
        element: <App />,
        children: [{ index: true, element: <GetQuotePage /> }]
    },

    {
        path: "*",
        element: <App />,
        children: [{ index: true, element: <HomePage /> }],
    }
])

export default function AppRoutes() {
    return <RouterProvider router={router} />
}