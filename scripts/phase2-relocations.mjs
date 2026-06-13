/** Supplementary chapters moved when book claims ch-102–ch-125 */

export const SUPPLEMENTARY_RELOCATIONS = [
  ["ch-102.json", "ch-153.json", { id: "ch-153", number: 153, tags: ["legacy", "gharana"] }],
  ["ch-103.json", "ch-154.json", { id: "ch-154", number: 154, tags: ["legacy", "riyaz"] }],
  ["ch-105.json", "ch-155.json", { id: "ch-155", number: 155, tags: ["legacy"] }],
  ["ch-106.json", "ch-156.json", { id: "ch-156", number: 156, tags: ["legacy"] }],
  ["ch-107.json", "ch-157.json", { id: "ch-157", number: 157, tags: ["legacy"] }],
  ["ch-108.json", "ch-158.json", { id: "ch-158", number: 158, tags: ["legacy", "riyaz"] }],
  ["ch-109.json", "ch-159.json", { id: "ch-159", number: 159, tags: ["legacy", "ornamentation"] }],
  ["ch-110.json", "ch-160.json", { id: "ch-160", number: 160, tags: ["legacy", "supplementary"] }],
  ["ch-113.json", "ch-161.json", { id: "ch-161", number: 161, tags: ["legacy", "riyaz"] }],
  ["ch-114.json", "ch-162.json", { id: "ch-162", number: 162, tags: ["legacy", "raga"] }],
  ["ch-115.json", "ch-163.json", { id: "ch-163", number: 163, tags: ["legacy", "raga"] }],
  ["ch-116.json", "ch-164.json", { id: "ch-164", number: 164, tags: ["legacy", "raga"] }],
  ["ch-117.json", "ch-165.json", { id: "ch-165", number: 165, tags: ["legacy", "raga"] }],
  ["ch-118.json", "ch-166.json", { id: "ch-166", number: 166, tags: ["legacy", "raga"] }],
  ["ch-119.json", "ch-136.json", { id: "ch-136", number: 136, tags: ["legacy", "tala"] }],
  ["ch-120.json", "ch-137.json", { id: "ch-137", number: 137, tags: ["legacy", "tala"] }],
  ["ch-121.json", "ch-138.json", { id: "ch-138", number: 138, tags: ["legacy", "tala"] }],
  ["ch-122.json", "ch-139.json", { id: "ch-139", number: 139, tags: ["legacy", "tala"] }],
  ["ch-123.json", "ch-140.json", { id: "ch-140", number: 140, tags: ["legacy", "gayaki"] }],
  ["ch-124.json", "ch-141.json", { id: "ch-141", number: 141, tags: ["legacy", "gayaki"] }],
  ["ch-125.json", "ch-142.json", { id: "ch-142", number: 142, tags: ["legacy", "raga"] }],
  ["ch-126.json", "ch-143.json", { id: "ch-143", number: 143, tags: ["legacy", "shravan"] }],
  ["ch-127.json", "ch-144.json", { id: "ch-144", number: 144, tags: ["legacy", "riyaz"] }],
  ["ch-128.json", "ch-145.json", { id: "ch-145", number: 145, tags: ["legacy", "raga"] }],
  ["ch-129.json", "ch-146.json", { id: "ch-146", number: 146, tags: ["legacy", "raga"] }],
  ["ch-130.json", "ch-147.json", { id: "ch-147", number: 147, tags: ["legacy", "raga"] }],
  ["ch-131.json", "ch-148.json", { id: "ch-148", number: 148, tags: ["legacy", "tala"] }],
  ["ch-132.json", "ch-149.json", { id: "ch-149", number: 149, tags: ["legacy", "tala"] }],
  ["ch-133.json", "ch-150.json", { id: "ch-150", number: 150, tags: ["legacy", "gayaki"] }],
  ["ch-134.json", "ch-151.json", { id: "ch-151", number: 151, tags: ["legacy", "gayaki"] }],
  ["ch-135.json", "ch-152.json", { id: "ch-152", number: 152, tags: ["legacy", "assessment"] }],
];

export const LEGACY_LESSON_NEW_TARGETS = {
  "2": "ch-153", "3": "ch-154", "5": "ch-155", "6": "ch-156", "7": "ch-157", "8": "ch-158",
  "9": "ch-159", "10": "ch-160", "13": "ch-161", "14": "ch-162", "15": "ch-163", "16": "ch-164",
  "17": "ch-165", "18": "ch-166", "19": "ch-136", "20": "ch-137", "21": "ch-138", "22": "ch-139",
  "23": "ch-140", "24": "ch-141", "25": "ch-142", "26": "ch-143", "27": "ch-144", "28": "ch-145",
  "29": "ch-146", "30": "ch-147", "31": "ch-148", "32": "ch-149", "33": "ch-150", "34": "ch-151",
  "35": "ch-152",
};

export const SUPPLEMENTARY_OLD_TO_NEW = Object.fromEntries(
  SUPPLEMENTARY_RELOCATIONS.map(([src, dst]) => [src.replace(".json", ""), dst.replace(".json", "")])
);
