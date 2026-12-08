import { bucketItemsKey } from "@/hooks/useBucketItems";
import { tripsKey } from "@/hooks/useTrips";

describe("query key helpers", () => {
  test("returns the bucket items query key for a user", () => {
    expect(bucketItemsKey("user-1")).toEqual(["bucket-items", "user-1"]);
  });

  test("returns the bucket items query key when the user is signed out", () => {
    expect(bucketItemsKey(null)).toEqual(["bucket-items", null]);
  });

  test("returns the trips query key for a user", () => {
    expect(tripsKey("user-1")).toEqual(["trips", "user-1"]);
  });

  test("returns the trips query key when the user is signed out", () => {
    expect(tripsKey(null)).toEqual(["trips", null]);
  });
});
