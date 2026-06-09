import { createBrowserRouter } from "react-router";
import { SplashScreen } from "./screens/SplashScreen";
import { Onboarding1 } from "./screens/Onboarding1";
import { Onboarding2 } from "./screens/Onboarding2";
import { Onboarding3 } from "./screens/Onboarding3";
import { Login } from "./screens/Login";
import { Register } from "./screens/Register";
import { OTPVerification } from "./screens/OTPVerification";
import { CollegeIDUpload } from "./screens/CollegeIDUpload";
import { FaceVerification } from "./screens/FaceVerification";
import { MainLayout } from "./layouts/MainLayout";
import { Home } from "./screens/Home";
import { Explore } from "./screens/Explore";
import { PostListing } from "./screens/PostListing";
import { Chat } from "./screens/Chat";
import { Profile } from "./screens/Profile";
import { ItemDetail } from "./screens/ItemDetail";
import { Services } from "./screens/Services";
import { Booking } from "./screens/Booking";
import { Emergency } from "./screens/Emergency";
import { Earnings } from "./screens/Earnings";
import { ResourceHub } from "./screens/ResourceHub";
import { Notifications } from "./screens/Notifications";
import { ChatDetail } from "./screens/ChatDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/onboarding-1",
    Component: Onboarding1,
  },
  {
    path: "/onboarding-2",
    Component: Onboarding2,
  },
  {
    path: "/onboarding-3",
    Component: Onboarding3,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/otp-verification",
    Component: OTPVerification,
  },
  {
    path: "/college-id-upload",
    Component: CollegeIDUpload,
  },
  {
    path: "/face-verification",
    Component: FaceVerification,
  },
  {
    path: "/app",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "explore", Component: Explore },
      { path: "post", Component: PostListing },
      { path: "chat", Component: Chat },
      { path: "profile", Component: Profile },
      { path: "item/:id", Component: ItemDetail },
      { path: "services", Component: Services },
      { path: "booking/:id", Component: Booking },
      { path: "emergency", Component: Emergency },
      { path: "earnings", Component: Earnings },
      { path: "resources", Component: ResourceHub },
      { path: "notifications", Component: Notifications },
      { path: "chat/:id", Component: ChatDetail },
    ],
  },
]);
