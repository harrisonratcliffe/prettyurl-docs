import nextra from "nextra";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const withNextra = nextra({});

export default withNextra({
  images: {
    unoptimized: true,
  },
});
