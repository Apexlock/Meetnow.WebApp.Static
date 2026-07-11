import { delay } from "@/lib/delay";
import type { FeedItem } from "@/types";
import momentsData from "@/mock/moments.json";
import intentsData from "@/mock/intents.json";
import businessesData from "@/mock/businesses.json";
import type { Moment, Intent, Business } from "@/types";

const moments = momentsData as Moment[];
const intents = intentsData as Intent[];
const businesses = businessesData as Business[];

function buildFeed(): FeedItem[] {
  const momentItems: FeedItem[] = moments.map((data) => ({ kind: "moment", data }));
  const intentItems: FeedItem[] = intents.map((data) => ({ kind: "intent", data }));
  // A curated business appears occasionally in the feed, not on every load.
  const businessItems: FeedItem[] = businesses.slice(0, 6).map((data) => ({ kind: "business", data }));

  const merged: FeedItem[] = [];
  let momentIndex = 0;
  let intentIndex = 0;
  let businessIndex = 0;
  let position = 0;

  while (momentIndex < momentItems.length || intentIndex < intentItems.length || businessIndex < businessItems.length) {
    if (momentIndex < momentItems.length) merged.push(momentItems[momentIndex++]);
    position++;
    if (position % 4 === 0 && intentIndex < intentItems.length) merged.push(intentItems[intentIndex++]);
    if (position % 7 === 0 && businessIndex < businessItems.length) merged.push(businessItems[businessIndex++]);
  }

  return merged;
}

export const FeedService = {
  async getFeed(): Promise<FeedItem[]> {
    return delay(buildFeed());
  },

  async getMoments(): Promise<Moment[]> {
    return delay(moments);
  },

  async getMomentById(id: string): Promise<Moment | undefined> {
    return delay(moments.find((moment) => moment.id === id));
  },

  async getIntents(): Promise<Intent[]> {
    return delay(intents);
  },
};
