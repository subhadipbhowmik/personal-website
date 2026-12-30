import { permanentRedirect } from "next/navigation";

export default function StoryRedirectPage() {
  permanentRedirect("/my-journey/");
}
