---
title: "I have a Meta Account now, apparently"
date: "2026-12-15"
description: "I opened Instagram to manage two-factor authentication and came out with a Meta Account."
tags: ["privacy", "web"]
---

I opened Instagram to manage my two-factor authentication and found out
that what I'd been calling an Instagram account was now a profile inside a
Meta Account. I didn't sign up for one. It was just there.

![WhatsApp and Instagram framed by the Meta logo — AI-generated illustration](/blog/meta-account.webp "1600x800")

To me, Meta has always been a company that makes several products —
Facebook, WhatsApp, Instagram. Separate apps, separate accounts and one
company behind them that I never had to think about. Opening the two-factor
settings was the moment I had to.

## From account to profile

Meta
[announced the change](https://about.fb.com/news/2026/04/meta-account/) on
April 23, 2026. Accounts Center, the shared settings screen that sat on top
of Facebook, Instagram and the rest, turns into a Meta Account on its own,
gradually, over about a year. The Meta Account covers Facebook, Instagram,
Messenger, Threads, Meta AI, the AI glasses and Quest headsets.

What moves up is everything that decides who gets in: the password,
two-factor authentication and the email address on the account. Personal
details and ad preferences sit there too. What's specific to an app stays
with the app — Meta's examples are who can see your Facebook posts and
tagging on Instagram.

So Instagram keeps the profile: the username, the posts, the people who
follow it. The part I log into is a Meta Account now.

## Optional, not opt-out

The migration isn't a choice. Meta's announcement doesn't describe a way to
refuse it or go back, and the
[explainer from Australia's ABC](https://www.abc.net.au/news/2026-10-27/what-is-meta-account-facebook-instagram-explained/107313814)
answers the opt-out question in one word: no.

Merging is a choice. Meta says you can keep one Meta Account for Facebook
and another for Instagram and move profiles in and out of one at any time.
A shared password is optional. Shared two-factor authentication, once the
profiles are under the same Meta Account, is not: when it's on, it
[applies to every profile and device in the account](https://www.meta.com/help/meta-account/876751767182450/).
WhatsApp only joins if it was already in Accounts Center, and it can be
taken out again.

I don't use Facebook, although getting rid of my old account has turned out
to be harder than I expected. I can no longer access it, and Meta's support
channels haven't given me a way to request its deletion. I contacted
Serbia's Commissioner for Information of Public Importance and Personal
Data Protection to find out how to reach Meta or its local representative.
The request is still pending.

So there's a certain irony in spending weeks trying to leave one Meta
product, only to find that another has moved me into an account designed to
hold them all.

## Easier for whom

As a developer, I understand the appeal. Separate logins for every app can
mean separate implementations of two-factor authentication, separate
recovery flows and settings that drift out of sync between them. One
identity service is less code, one place to fix a bug and one system to
secure. Passkeys now work on Instagram, which is exactly the kind of
feature that comes easier with one system underneath.

But one system to secure is also one system to get wrong. A smaller attack
surface doesn't necessarily mean less damage once someone is in. That's the
blast radius, and here it depends on what the account holds. With one
profile in it, a takeover costs about what it used to. With several
profiles under the same account, a single takeover could compromise all of
them. Jennifer Williams, a cyber security lecturer at Macquarie University,
told ABC the new system is likely no more or less secure than the old one,
but that a breach would have a bigger impact.

Recovery is where it gets tested. In June,
[Malwarebytes wrote](https://www.malwarebytes.com/blog/ai/2026/06/metas-ai-support-bot-happily-handed-instagram-accounts-to-hackers)
that attackers had been asking Meta's AI support assistant to change the
email address on Instagram accounts they didn't own. The bot did it and
sent the one-time code to the attacker's inbox. The accounts it handed over
included the Obama White House's and Sephora's. Reporting at the time said
the trick failed on accounts with two-factor authentication, even with SMS
codes — the setting I'd gone in to manage.

That hole was real, but it was in a support assistant allowed to change
account details without checking who was asking, not in how the accounts
were structured. Meta says it's fixed. What the Meta Account could change
is the impact of the next one: the email and the second factor that
recovery leans on now sit above every profile in the account. The risk is
architectural. The outcome depends on the implementation.

Ryan Ko of the University of Queensland made the other half of the argument
in the same ABC piece. The bigger issue, in his view, is privacy: one
identity makes one person easier to track and profile. The risk isn't only
concentrated access, but "concentrated knowledge of the user."

Easier to build is a good reason for Meta to want this. It isn't a reason
for me to have it.

## Meta has done this before

The name isn't new. In 2020, Oculus started requiring a Facebook account to
log into its headsets. In 2022, Meta
[introduced a separate login for VR](https://www.meta.com/blog/meta-accounts/)
that didn't need Facebook. It called it a Meta account.

When Threads launched in July 2023, a Threads profile could only be deleted
by deleting the Instagram account it came from. Meta changed that in
November.

In April 2025, the European Commission
[fined Meta €200 million](https://ec.europa.eu/commission/presscorner/detail/en/ip_25_1085)
under the Digital Markets Act. Its "pay or consent" model — pay a monthly
fee or agree to personalized ads — didn't let users freely consent to Meta
combining their personal data across its services. Meta has disputed the
decision.

None of these is the Meta Account. What they have in common is coupling:
tying one product to another and making the way out harder than the way in.

An account designed to hold every Meta product is also a convenient place
to advertise the rest. I wouldn't be surprised if the screen where I manage
two-factor authentication started suggesting a Facebook account to go with
it.

## A layer up

Instagram has belonged to the same company since 2012, and my profile on it
was never really mine — the handle was always theirs to give and take. That
hasn't changed.

What changed is the layer above it. The email, the password and the second
factor that get me into that profile used to belong to the app I actually
use. Now they belong to an account designed to hold every Meta product,
whether I use them or not.

I went in to secure my Instagram account. Apparently, I was securing my
Meta Account.
