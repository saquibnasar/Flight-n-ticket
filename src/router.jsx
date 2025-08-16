import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./home";
import About from "./About";
import InternationalTravelDeals from "./component/InternationalTravelDeals";
import ContactUs from "./component/ContactUs";
import France from "./component/France";
import Canada from "./component/canada";
import Europe from "./component/Europe";
import RefundPolicy from "./component/RefundPolicy";
import TermsConditions from "./component/TermsConditions";
import PrivacyPolicy from "./component/PrivacyPolicy";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <div className="text-white">404</div>,
    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "about",
        element: <About />,
      },
      {
        path: "international-travel-deals",
        element: <InternationalTravelDeals />,
      },
      {
        path: "contact-us",
        element: <ContactUs />,
      },
      {
        path: "france",
        element: <France />,
      },
      {
        path: "canada",
        element: <Canada />,
      },
      {
        path: "europe",
        element: <Europe />,
      },
      {
        path: "refund-policy",
        element: <RefundPolicy />,
      },
      {
        path: "terms-conditions",
        element: <TermsConditions />,
      },
      {
        path: "privacy-policy",
        element: <PrivacyPolicy />,
      },
    ],
  },
]);

export default router;
