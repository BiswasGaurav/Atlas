---
title: Most hard problems are easy ones in disguise
date: 2026-12-19
summary: What a few thousand competitive programming problems taught me about spotting the simple problem hiding inside a scary one.
---

I've solved over 2,800 problems across Codeforces, LeetCode, CodeChef and CSES. If I had to boil all of them down to one lesson, it would be this: most problems that look hard are easy problems wearing a costume. Getting better is mostly getting faster at seeing through the costume.

Here are the disguises I run into most.

## The constraints are a hint

Problem setters choose input limits carefully, and the limits quietly tell you which algorithm they expect. A rough guide, assuming about 10^8 simple operations per second:

- **n ≤ 20**: try every subset, `O(2^n)`. Bitmasks are probably involved.
- **n ≤ 500**: `O(n^3)` fits. Think dynamic programming over intervals or pairs.
- **n ≤ 5000**: `O(n^2)` fits.
- **n ≤ 2·10^5**: you need `O(n log n)` or better. Sorting, binary search, segment trees, two pointers.

Reading the constraints before the story often tells you which family of solutions to look in before you've understood the problem.

## "Minimise the maximum" means binary search

Whenever a problem asks you to minimise the largest something, or maximise the smallest, there's a good chance it's binary search wearing a costume.

Take a classic: split an array into at most `k` contiguous parts so that the largest part sum is as small as possible. Searching over all the ways to split is hopeless. But flip the question around: _given a limit X, can I split the array into at most k parts that each sum to at most X?_ That one is easy: walk left to right and start a new part whenever the next number would push you over X.

And if limit X works, any bigger limit works too. That monotonic yes/no is exactly what binary search needs:

```cpp
bool fits(const vector<long long>& a, int k, long long limit) {
    int parts = 1;
    long long cur = 0;
    for (long long x : a) {
        if (x > limit) return false;
        if (cur + x > limit) { parts++; cur = 0; }
        cur += x;
    }
    return parts <= k;
}

long long solve(const vector<long long>& a, int k) {
    long long lo = 0, hi = accumulate(a.begin(), a.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (fits(a, k, mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
}
```

The "hard" optimisation problem turned into an easy check and a standard loop.

## "Count the subarrays" means prefix sums

How many subarrays add up to exactly `k`? Checking every pair of endpoints is `O(n^2)`. But the sum of a subarray is just the difference of two prefix sums, so the question becomes: _for each position, how many earlier prefix sums equal the current prefix sum minus k?_ A hash map answers that in one pass.

Once you've seen this once, a surprising number of counting problems turn out to be the same problem in a different outfit.

## When stuck, shrink it

My most reliable move when nothing clicks: solve tiny cases by hand, or write a brute force and print the answers for n = 1, 2, 3, and so on. Patterns that are invisible in the problem statement are often obvious in a column of numbers.

The brute force also pays off later. Run it against your fast solution on thousands of random small inputs, and the first mismatch is a free bug report.

## It works outside contests too

This habit carries straight into real engineering. A failure spreading through a set of microservices is a graph problem. Splitting work across a fixed number of workers is a scheduling problem. "Is this config valid?" is often a constraint check.

The details are messier than in a contest, but the first question is the same: _which easy problem is this pretending not to be?_
