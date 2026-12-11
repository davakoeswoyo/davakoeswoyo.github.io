// Every project lives in one collection, shown in this order.
// medium picks the homepage group: "web", "systems", "xr" or "experiment".
// oneLiner is the card text. A project with caseStudy gets the full case-study page:
//   role, client and timeline are a string or [main line, smaller note]; clientLabel defaults to "Client"
//   (use "Built for" on Ascend builds); caseStudy holds background, brief, approach, highlights[], result.
// Projects without caseStudy use descSections and roleSections instead.
// Leave year empty to hide it. Adding an entry here is all the homepage needs.
// liveEmbed: the live site allows being shown inside this page (Squarespace and logged-in apps don't).
// cta: [label, link] for the main header button when there is no public liveUrl (e.g. a demo login by email).
window.portfolioData = {
    work: {
        nasaru: {
            medium: "web",
            name: "Nasaru Child Foundation",
            oneLiner: `A site for a children's education foundation in Tanzania to win supporters and take donations, designed and built on my own.`,
            role: ["Designer & web developer", "Freelance, design to launch"],
            client: ["Nasaru Child Foundation", "Oltukai Village, Tanzania"],
            context: "Freelance · design to launch",
            type: "Nonprofit website",
            year: "2026",
            timeline: ["1–2 months", "From October 2026"],
            stack: ["HTML & CSS prototypes", "WordPress", "Fluent Forms", "ClickPesa"],
            liveUrl: "https://nasaruchildfoundation.org",
            liveEmbed: true,
            caseStudy: {
                background: [
                    `Nasaru Child Foundation is a registered, community-led foundation started by Marina Laizer in Oltukai Village, Monduli, Tanzania. It gives Maasai children aged about two to ten an early education and a daily meal, in a learning space the community provides. Today that means fifteen children and one volunteer teacher, with no established funders yet.`,
                    `The project came to me through a friend: the owner of Aluka, the villa company Laïa works with for its Bingin spa.`
                ],
                brief: `Nasaru had a Facebook page and an Instagram account, but no way to take donations. Marina needed a credible place to build support for the foundation, collect donations, and show supporters what their donations have done.`,
                approach: [
                    `I designed straight in code: three directions, each a high-fidelity HTML prototype you can click through on <a href="https://pitch.davakoeswoyo.com" target="_blank" rel="noreferrer">pitch.davakoeswoyo.com</a>. That is how I start most projects, and Nasaru chose one. I built it in WordPress and handled everything around it: I bought the domain and transferred it to the foundation, set up WordPress, and wrote a how-to guide so Marina can edit the site and post updates herself.`,
                    `PayPal and the usual payment providers don't work in Tanzania, so I researched local options and found ClickPesa. It works with the foundation's existing bank and lets donors pay through a payment link instead of a bank transfer.`
                ],
                highlights: [
                    `One page that takes visitors from the children's situation to the donation ask: about, programmes, team and how to help.`,
                    `An Updates section Marina runs herself with the guide I wrote. She has already published her first posts.`,
                    "A volunteer application form with spam protection.",
                    `Donations by bank transfer from launch, with a ClickPesa payment link on the way so donors can pay without one.`
                ],
                result: `The site has been live since November 2026, and Marina publishes updates herself. Donors can already give online by bank transfer. The ClickPesa payment link, which saves them the transfer, goes live once the foundation finishes setting it up.`
            },
            screens: [
                {
                    label: "Home",
                    image: "assets/site-gallery/nasaru/01-home.webp",
                    thumb: "assets/site-gallery/nasaru/01-home-thumb.webp"
                },
                {
                    label: "Updates",
                    image: "assets/site-gallery/nasaru/02-updates.webp",
                    thumb: "assets/site-gallery/nasaru/02-updates-thumb.webp"
                },
                {
                    label: "Update post",
                    image: "assets/site-gallery/nasaru/03-article.webp",
                    thumb: "assets/site-gallery/nasaru/03-article-thumb.webp"
                }
            ],
            // The project page shows the top of the homepage; Enlarge opens the full capture.
            stageImage: "assets/site-gallery/nasaru/01-home-stage.webp",
            preview: { screenshotUrl: "assets/site-gallery/nasaru/01-home-card.webp" }
        },

        laia: {
            medium: "web",
            name: "Laïa",
            oneLiner: `A bilingual site for a spa, café and nail studio with three locations in Uluwatu, designed, coded and maintained by me.`,
            role: ["Designer & web developer", "Plus search, analytics and Google profiles"],
            client: ["Laïa", "Uluwatu, Bali"],
            clientLabel: "Built for",
            context: "Independent · design to launch",
            type: "Brand website",
            year: "2026",
            timeline: ["About 6 weeks", "Late June to early August 2026"],
            stack: ["HTML", "CSS", "JavaScript", "Vercel", "GitHub", "Google Analytics", "Google Business Profile"],
            liveUrl: "https://laiabali.com",
            liveEmbed: true,
            caseStudy: {
                background: [
                    `Laïa is a spa, café and nail studio with three locations on Bali's Bukit Peninsula: a café and spa in Ungasan, a spa and nail studio in Pecatu, and a spa at Aluka in Bingin. I own and run the café.`,
                    `I built Laïa's first site in Squarespace. By 2026 it looked dated and guests found it hard to find their way around, so I rebuilt it from scratch with a fresher look and new photos.`
                ],
                brief: `The site had to show Laïa's services, explain what each of the three locations offers, and turn visitors into bookings on WhatsApp.`,
                approach: [
                    `I designed straight in code, as a clickable prototype on my pitch site, then moved Laïa off Squarespace to a private GitHub repository deployed on Vercel, and moved the domain to my own registrar account.`,
                    `I wrote the copy, drafting it with AI from my own knowledge of each location, and had the Indonesian version translated with AI. I organised the photo shoot with the photographer, laid out where every photo goes, and had my family review the copy before launch.`,
                    `Spas are competitive in this area, so I handled search optimisation myself, set up analytics to see where visitors come from and where they go, and created the Google Business profiles for all three businesses, which I still maintain.`
                ],
                highlights: [
                    `A page for each location with opening hours, menus and prices, and directions.`,
                    "One-tap booking on WhatsApp.",
                    `The whole site in English and Indonesian, with both versions declared to search engines.`,
                    `Structured data and a sitemap that help Google understand Laïa and its locations.`,
                    `Updates go live straight from GitHub, with no site builder in the way.`
                ],
                figures: [
                    ["1,800", "clicks from Google Search, August to November 2026"],
                    ["8.9%", "of people who saw Laïa on Google clicked through"],
                    ["14,586", "calls, directions and bookings from the three Google profiles, July to early December 2026"],
                    ["100", "Lighthouse performance score on desktop (96 on phones), and 100 for SEO"]
                ],
                result: [
                    `Guests no longer complain that the site is confusing, it is far easier to maintain, and many more bookings now come in through it, helped by Laïa's ads pointing to it.`,
                    `The site kept its visitors through the domain change: about 3,000 a month, as many as the old site had, even in a slow month across Bali.`,
                    `Since launch, Google has shown the site 20,200 times in search results, at an average position of 7.8, on the first page. The Google Business profiles I set up for Ungasan, Pecatu and Bingin each had between 4,500 and 5,300 interactions from July to early December 2026.`
                ]
            },
            screens: [
                {
                    label: "Home",
                    image: "assets/site-gallery/laia/01-home.webp",
                    thumb: "assets/site-gallery/laia/01-home-thumb.webp"
                },
                {
                    label: "Locations",
                    image: "assets/site-gallery/laia/02-locations.webp",
                    thumb: "assets/site-gallery/laia/02-locations-thumb.webp"
                },
                {
                    label: "Ungasan",
                    image: "assets/site-gallery/laia/03-ungasan.webp",
                    thumb: "assets/site-gallery/laia/03-ungasan-thumb.webp"
                },
                {
                    label: "Pecatu",
                    image: "assets/site-gallery/laia/04-pecatu.webp",
                    thumb: "assets/site-gallery/laia/04-pecatu-thumb.webp"
                },
                {
                    label: "Bingin",
                    image: "assets/site-gallery/laia/05-bingin.webp",
                    thumb: "assets/site-gallery/laia/05-bingin-thumb.webp"
                },
                {
                    label: "About",
                    image: "assets/site-gallery/laia/06-about.webp",
                    thumb: "assets/site-gallery/laia/06-about-thumb.webp"
                }
            ],
            // The project page shows the top of the homepage; Enlarge opens the full capture.
            stageImage: "assets/site-gallery/laia/01-home-stage.webp",
            preview: { screenshotUrl: "assets/site-gallery/laia/01-home-card.webp" }
        },

        dani: {
            medium: "web",
            name: "Coaching by Dani",
            oneLiner: `A site for a cupping and massage practice in the Netherlands, designed in Figma and built as my own WordPress theme.`,
            role: ["Designer & web developer", "Built through Ascend Marketing"],
            client: ["Coachingbydani", "Sneek, Netherlands"],
            clientLabel: "Built for",
            context: "Built through Ascend Marketing",
            type: "Health practice website",
            year: "2025 - 2026",
            timeline: ["About 4 months", "October 2025 to January 2026"],
            stack: ["Figma", "WordPress", "Custom block theme", "Google Site Kit"],
            liveUrl: "https://coachingbydani.nl",
            liveEmbed: true,
            caseStudy: {
                background: [
                    `Coachingbydani is Dani Al-Nashi's practice in Sneek, in the north of the Netherlands. It offers Body Release Cupping and relaxation massage by appointment, along with advice on supplements and blood tests.`,
                    `The project came to me through Ascend Marketing, a Dutch agency that brings web design clients to me. The design and the build are my own.`
                ],
                brief: `Dani only had an Instagram account. The practice needed a site that explains cupping and each treatment, brings in more bookings, and gives the supplement range a place to sell.`,
                approach: [
                    `I designed the site in Figma, pitched it to Dani and adjusted it until he was happy with it. Then I built it in WordPress as my own theme, made with the block editor.`,
                    `Around the pages, I set up the product range, the blog and its article layout, the contact form and a Google reviews badge. I also optimised the pages for local searches in Sneek and connected Google Site Kit for analytics.`
                ],
                highlights: [
                    `Ten pages in Dutch, from the two treatments and their prices to the story behind the practice.`,
                    `A product range that groups supplements, blood tests, bundles and skincare.`,
                    `A blog with categories and an article layout that opens with a list of what each article covers.`,
                    "Treatment pages set up for local searches, such as cupping in Sneek.",
                    `A contact form that asks what the question is about, so each message arrives with its topic.`
                ],
                figures: [
                    ["98", "Lighthouse performance score, on phones and on desktop"],
                    ["100", "Lighthouse scores for accessibility, best practices and SEO"]
                ],
                result: `The site went live in January 2026 and gave the practice its first home beyond Instagram, with its treatments, prices, products and blog in one place.`
            },
            screens: [
                {
                    label: "Home",
                    image: "assets/site-gallery/dani/01-home.webp",
                    thumb: "assets/site-gallery/dani/01-home-thumb.webp"
                },
                {
                    label: "Treatments",
                    image: "assets/site-gallery/dani/02-behandelingen.webp",
                    thumb: "assets/site-gallery/dani/02-behandelingen-thumb.webp"
                },
                {
                    label: "Body Release Cupping",
                    image: "assets/site-gallery/dani/03-body-release-cupping.webp",
                    thumb: "assets/site-gallery/dani/03-body-release-cupping-thumb.webp"
                },
                {
                    label: "Relaxation massage",
                    image: "assets/site-gallery/dani/04-ontspanningsmassage.webp",
                    thumb: "assets/site-gallery/dani/04-ontspanningsmassage-thumb.webp"
                },
                {
                    label: "Supplements",
                    image: "assets/site-gallery/dani/05-supplementen.webp",
                    thumb: "assets/site-gallery/dani/05-supplementen-thumb.webp"
                },
                {
                    label: "Product range",
                    image: "assets/site-gallery/dani/06-assortiment.webp",
                    thumb: "assets/site-gallery/dani/06-assortiment-thumb.webp"
                },
                {
                    label: "About Dani",
                    image: "assets/site-gallery/dani/07-over-mij.webp",
                    thumb: "assets/site-gallery/dani/07-over-mij-thumb.webp"
                },
                {
                    label: "Prices",
                    image: "assets/site-gallery/dani/08-tarieven.webp",
                    thumb: "assets/site-gallery/dani/08-tarieven-thumb.webp"
                },
                {
                    label: "Blog",
                    image: "assets/site-gallery/dani/09-blogs.webp",
                    thumb: "assets/site-gallery/dani/09-blogs-thumb.webp"
                },
                {
                    label: "Contact",
                    image: "assets/site-gallery/dani/10-contact.webp",
                    thumb: "assets/site-gallery/dani/10-contact-thumb.webp"
                }
            ],
            // The project page shows the top of the homepage; Enlarge opens the full capture.
            stageImage: "assets/site-gallery/dani/01-home-stage.webp",
            preview: { screenshotUrl: "assets/site-gallery/dani/01-home-card.webp" }
        },

        ascend: {
            medium: "web",
            name: "Ascend Marketing",
            oneLiner: `The agency's own site, designed and built as my own WordPress theme, and still maintained by me.`,
            role: ["Designer & web developer", "Sole maintainer since launch"],
            client: ["Ascend Marketing", "Netherlands"],
            clientLabel: "Built for",
            context: "Built through Ascend Marketing",
            type: "Marketing agency website",
            year: "2025 - present",
            timeline: ["Summer 2025", "Maintained ever since"],
            stack: ["Figma", "WordPress", "Custom block theme"],
            liveUrl: "https://ascendmarketing.nl",
            liveEmbed: true,
            caseStudy: {
                background: `Ascend Marketing is a Dutch marketing agency offering social media content, Meta advertising and web design. It is also the agency that brings web design clients to me, so this was its own site.`,
                brief: `Ascend needed one place that shows all of its services, somewhere to send prospective clients to start working together, and a destination for its own advertising.`,
                approach: [
                    `As with every Ascend project, I designed the site in Figma, pitched it, and adjusted it until Ascend was happy. Then I built it in WordPress as my own block theme, with no page builder.`,
                    `Ascend supplied the text, photos and videos. I designed and built everything else, set up search optimisation and analytics, and I have been the site's only developer since launch.`
                ],
                highlights: [
                    `A page for each service: social media and content, Meta advertising, and web design.`,
                    "Animated counters and a Google reviews feed for social proof.",
                    "A full-screen navigation menu on phones.",
                    "A contact form that turns visitors into enquiries."
                ],
                result: `Since launch, Ascend has won clients for its services through the site, and I still maintain it.`
            },
            screens: [
                {
                    label: "Home",
                    image: "assets/site-gallery/ascend/01-home.webp",
                    thumb: "assets/site-gallery/ascend/01-home-thumb.webp"
                },
                {
                    label: "Services",
                    image: "assets/site-gallery/ascend/02-services.webp",
                    thumb: "assets/site-gallery/ascend/02-services-thumb.webp"
                },
                {
                    label: "Social media & content",
                    image: "assets/site-gallery/ascend/03-social-media.webp",
                    thumb: "assets/site-gallery/ascend/03-social-media-thumb.webp"
                },
                {
                    label: "Meta advertising",
                    image: "assets/site-gallery/ascend/04-meta-adverteren.webp",
                    thumb: "assets/site-gallery/ascend/04-meta-adverteren-thumb.webp"
                },
                {
                    label: "Web design & development",
                    image: "assets/site-gallery/ascend/05-webdesign.webp",
                    thumb: "assets/site-gallery/ascend/05-webdesign-thumb.webp"
                },
                {
                    label: "About us",
                    image: "assets/site-gallery/ascend/06-over-ons.webp",
                    thumb: "assets/site-gallery/ascend/06-over-ons-thumb.webp"
                },
                {
                    label: "Contact",
                    image: "assets/site-gallery/ascend/07-contact.webp",
                    thumb: "assets/site-gallery/ascend/07-contact-thumb.webp"
                }
            ],
            // The project page shows the top of the homepage; Enlarge opens the full capture.
            stageImage: "assets/site-gallery/ascend/01-home-stage.webp",
            preview: { screenshotUrl: "assets/site-gallery/ascend/01-home-card.webp" }
        },

        flex: {
            medium: "web",
            name: "Flex Kitchen & Living",
            oneLiner: `A site for a restaurant and long-stay rooms in Canggu, designed in Figma and built in Squarespace, with bookings on WhatsApp.`,
            role: ["Designer & web developer", "Built through Ascend Marketing"],
            client: ["Flex Kitchen & Living", "Canggu, Bali"],
            clientLabel: "Built for",
            context: "Built through Ascend Marketing",
            type: "Hospitality website",
            year: "2025",
            timeline: ["About 2 months", "From February 2025"],
            stack: ["Figma", "Squarespace"],
            liveUrl: "https://www.flexlivingbali.com/home",
            caseStudy: {
                background: [
                    `Flex Kitchen & Living is a restaurant and long-stay rooms under one roof in Canggu, Bali. Flex Living rents four fully equipped rooms for short and long stays, and Flex Kitchen is the restaurant on site. The brand's pole studios already had a site of their own, so Flex wanted a separate one for the rooms and the kitchen.`,
                    `The project came through Ascend Marketing: its founder met Flex in Bali and passed the build on to me.`
                ],
                brief: `Flex needed somewhere to show guests its rooms and let them book one. To avoid paying for a booking system, bookings were to happen on WhatsApp.`,
                approach: [
                    `I designed the site in Figma and showed it to Flex. Once they agreed, I built it in Squarespace, which I had just used for Laïa's first site.`,
                    `Flex supplied the text and photos. I did the layout and placement of everything on every page, then handed the site over as a one-time build.`
                ],
                highlights: [
                    "A home page that introduces the whole brand.",
                    `A Living page that presents each room with its size, number of guests and price.`,
                    "A Kitchen page with the full menu.",
                    `Room bookings and food orders that go straight to the right WhatsApp number, with no booking software to pay for.`
                ],
                result: `The site launched in spring 2025 and was handed over to Flex. Guests can see every room and book it straight on WhatsApp.`
            },
            screens: [
                {
                    label: "Home",
                    image: "assets/site-gallery/flex/01-home.webp",
                    thumb: "assets/site-gallery/flex/01-home-thumb.webp"
                },
                {
                    label: "Flex Kitchen",
                    image: "assets/site-gallery/flex/02-kitchen.webp",
                    thumb: "assets/site-gallery/flex/02-kitchen-thumb.webp"
                },
                {
                    label: "Flex Living",
                    image: "assets/site-gallery/flex/03-living.webp",
                    thumb: "assets/site-gallery/flex/03-living-thumb.webp"
                }
            ],
            // The project page shows the top of the homepage; Enlarge opens the full capture.
            stageImage: "assets/site-gallery/flex/01-home-stage.webp",
            preview: { screenshotUrl: "assets/site-gallery/flex/01-home-card.webp" }
        },

        loom: {
            medium: "systems",
            name: "Loom",
            oneLiner: `My own notes app that works offline, with AI on my own home server that summarises notes and suggests links between them.`,
            role: ["Designer & developer", "Directing a team of AI coding agents"],
            client: ["Myself", "Used daily for meetings and notes"],
            clientLabel: "Built for",
            context: "Personal project · built with AI coding agents",
            type: "Notes app",
            year: "2026",
            timeline: ["About 3 months", "July to October 2026, updated now and then"],
            stack: ["React", "TypeScript", "Supabase", "Ollama", "Electron", "Claude Code"],
            cta: ["Email me for a demo login", "mailto:davakswy@gmail.com?subject=Loom%20demo"],
            caseStudy: {
                background: [
                    `I wanted to learn how to build a full app from start to finish, and how to connect an AI to one, while making something I would actually use every day.`,
                    `I used Google Keep for my notes, but quick notes from meetings stayed messy and hard to read back. I like being precise about how my tools work, so I built my own.`
                ],
                brief: `A notes app for one person: fast to write in, working with or without a connection, and with an AI that turns rough notes into something readable, without my notes going to a cloud AI service.`,
                approach: [
                    `I specified the design and set the rules every AI agent had to follow: the notes are read from a copy on the device, every change goes through a queue, conflicts are never overwritten silently, and the AI only ever makes suggestions.`,
                    `A coordinator AI handed out tasks to worker AI agents in parallel tracks, and I directed the work. I reviewed every change before it went in, asking for different views of it so I could see exactly what it would change.`,
                    `The AI runs on <button class="po-inline" type="button" data-open="homeserver">my home server</button> through Ollama, so notes are summarised and searched without leaving hardware I control.`
                ],
                highlights: [
                    `Write the raw note, and the AI writes a readable summary next to it. Once I edit the summary, later changes merge into it instead of overwriting my words.`,
                    `The AI suggests links between notes based on their content and tags, plus tags and folders. Nothing is applied until I accept it.`,
                    "Search that finds notes by meaning as well as by exact words.",
                    `Desk collects everything with a due date and feeds it into my Google Calendar.`,
                    `Works offline and syncs when the connection returns. If the same note changed in two places, it shows both versions and I choose.`,
                    `One codebase running on the web, as a Windows desktop app and on Android.`
                ],
                result: `I use Loom every day for meetings and notes, and it has replaced Google Keep. The AI summaries turn my rough notes into something I can actually read back later. There is more I want to add when I find the time.`
            },
            screens: [
                {
                    label: "Notes",
                    image: "assets/site-gallery/loom/01-notes.webp",
                    thumb: "assets/site-gallery/loom/01-notes-thumb.webp"
                },
                {
                    label: "Note editor",
                    image: "assets/site-gallery/loom/02-note.webp",
                    thumb: "assets/site-gallery/loom/02-note-thumb.webp"
                },
                {
                    label: "Search",
                    image: "assets/site-gallery/loom/03-search.webp",
                    thumb: "assets/site-gallery/loom/03-search-thumb.webp"
                },
                {
                    label: "Desk",
                    image: "assets/site-gallery/loom/04-desk.webp",
                    thumb: "assets/site-gallery/loom/04-desk-thumb.webp"
                },
                {
                    label: "Mind-map",
                    image: "assets/site-gallery/loom/05-mind-map.webp",
                    thumb: "assets/site-gallery/loom/05-mind-map-thumb.webp"
                },
                {
                    label: "Suggestions",
                    image: "assets/site-gallery/loom/06-suggestions.webp",
                    thumb: "assets/site-gallery/loom/06-suggestions-thumb.webp"
                },
                {
                    label: "Tags",
                    image: "assets/site-gallery/loom/07-tags.webp",
                    thumb: "assets/site-gallery/loom/07-tags-thumb.webp"
                },
                {
                    label: "Folder",
                    image: "assets/site-gallery/loom/08-folder.webp",
                    thumb: "assets/site-gallery/loom/08-folder-thumb.webp"
                }
            ],
            preview: { screenshotUrl: "assets/site-gallery/loom/01-notes-card.webp" }
        },

        homeserver: {
            medium: "systems",
            name: "Home server",
            oneLiner: `My own server at home for photos, files, private AI and search, built and run by directing Claude Code.`,
            role: ["Builder & operator", "Directing Claude Code within my rules"],
            client: ["Myself", "The only user"],
            clientLabel: "Built for",
            context: "Personal project",
            type: "Self-hosted infrastructure",
            year: "2026",
            timeline: ["Since October 2026", "Running every day"],
            stack: ["Ubuntu", "Docker", "Tailscale", "Immich", "Ollama", "Claude Code"],
            caseStudy: {
                background: [
                    `I built this server to learn how servers work. It started as 4 TB of extra storage shared with my computer over the network, and grew as I found more uses for it.`,
                    `My 200 GB of Google storage was full and I didn't want to pay for more, so I set up my own photo library and drive. I also wanted to see how far an AI can be tuned on modest hardware, and <button class="po-inline" type="button" data-open="loom">Loom</button> needed an AI to write its summaries.`
                ],
                brief: `One machine with an Intel i5, 16 GB of memory and a 12 GB graphics card had to keep my photos and files, run AI privately, and look after itself: tell me when something breaks, and stay safe to leave running every day.`,
                approach: [
                    `I direct Claude Code, an AI coding agent, which configures the server. I decide what gets built and turn down what doesn't fit. It keeps a memory of its tasks and what comes next, and I keep that memory up to date.`,
                    `It works inside rules I set: nothing is deleted without me, decisions already settled can't be reopened, and it can't run an admin (sudo) command until I've checked it and said yes.`,
                    `Everything runs in Docker on Ubuntu. No ports are open on my router: I reach my services privately over Tailscale, and the game server goes through a tunnel.`
                ],
                highlights: [
                    `My own photo library in Immich, now 11,773 photos (117 GB), started from an 86 GB Google Takeout imported without a single error.`,
                    `Local AI with Ollama and Open WebUI, with private web search through SearXNG. It is also the AI behind Loom's summaries.`,
                    `Image generation and the text AI share one 12 GB graphics card, with a proxy that swaps the card's memory between them.`,
                    `16 health checks that alert me on Discord. A failed alert is saved to disk and sent again, because the alerter is most likely to break exactly when it has something to say, and a dead man's switch tells me if the alerter itself stops.`,
                    `A Discord thread connected to Claude Code on the server, where I can ask it quick questions, like what is left on its task list.`,
                    `After a power cut, three services were running on empty data because Docker started before the storage drive was ready. I took two backups first, recovered the data, and added a check and a fix to the start-up order.`,
                    `A file archive in copyparty, and a Minecraft server where Java and console players share one world.`
                ],
                result: `It has replaced Google Photos for my pictures and, through Loom, Google Keep for my notes. I can keep far more photos than my 200 GB plan allowed, it has run every day since October 2026, and it taught me how to run, secure and repair a server.`
            },
            screens: [
                {
                    label: "Discord alerts after a power cut",
                    image: "assets/site-gallery/homeserver/01-alerts.webp",
                    thumb: "assets/site-gallery/homeserver/01-alerts-thumb.webp"
                },
                {
                    label: "Asking the server for its task list",
                    image: "assets/site-gallery/homeserver/02-thread.webp",
                    thumb: "assets/site-gallery/homeserver/02-thread-thumb.webp"
                }
            ],
            preview: {}
        },

        ar: {
            medium: "xr",
            oneLiner: `A Unity tool I designed and built so students can make interactive AR storybooks without first building their own tools.`,
            context: "XR Lab, Hanze UAS · solo graduation project",
            name: "AR Story Builder",
            type: "Unity Package - AR Storytelling Tool",
            year: "2024 - 2025",
            role: ["Designer, researcher & developer", "Solo graduation project"],
            client: ["XR Lab, Hanze UAS", "Graduation client"],
            timeline: ["About 6 months", "September 2024 to March 2025"],
            stack: ["Unity 6", "C#", "AR Foundation", "Visual Scripting", "User interviews", "Usability testing"],
            cta: [
                "Read the design process (PDF)",
                "assets/docs/dava-koeswoyo-ar-story-builder-design-process.pdf"
            ],
            heroImage: "assets/game-gallery/ar-story-builder/01-story-map.webp",
            cardImage: "assets/game-gallery/ar-story-builder/01-story-map-card.webp",
            caseStudy: {
                background: [
                    `The XR Lab at Hanze University of Applied Sciences helps teachers and students research and build with AR and VR. Its teachers wanted students to try AR as a way to tell stories.`,
                    `I first worked on the idea during my internship at the lab in 2023, on an AR storybook where a reader's own drawings would appear in the story. For my graduation project the lab let me choose which part to take on, and I chose the tool students would use to build the stories.`
                ],
                brief: `Making an AR story meant building the tools first. No existing tool was made for it, so students needed real AR skills before they could even start on the story. This tool had to let university students with basic Unity skills, and no AR experience, build interactive AR storybooks and spend their time on the story.`,
                approach: [
                    `I started with research: desk research into AR storytelling, a review of six AR apps from IKEA Place to Pokémon Go, and interviews with nine Game Design and Game Technologies students about AR, how they learn and how they plan stories. Most of those who hadn't built in AR pointed to a lack of resources, hardware or opportunity, and said they would try it if that got easier.`,
                    `From that I wrote 21 design requirements and set their priorities with the client. I sketched four concepts, scored them on a weighted matrix and chose one with the client: a visual map of the story combined with ready-made interactions.`,
                    `I built it in three rounds and tested each one with students, one on one, while they thought aloud: three testers, then one, then eight in sessions of about an hour and a half. Each round changed the tool. The first made the Story Maker simpler and added explanations inside it, the second brought in AR, templates and more interactions, and the third added an installation guide, a full example story and reworked interactions.`
                ],
                highlights: [
                    `A Story Maker built on Unity's visual scripting. Each page is a node, so the graph reads like a storyboard of the story's flow, branches included, and students add pages without writing code.`,
                    `Ready-made interactions to drop onto any object, started by a tap, a shake of the phone or another object coming close, with effects from moving and rotating to changing colour. Every setting has a tooltip.`,
                    `A photo interaction: the reader photographs their own drawing, and the story places an object on top of it to play with in the AR world.`,
                    `An AR scene template, with onboarding that lets the reader place the story wherever they want in the room.`,
                    `Empty templates, a scene layout that shows what to edit, a building blocks guide inside the graph, and a complete short AR story as an example.`,
                    `An installation guide covering the prerequisites, setup, every feature, common problems and tips for building in AR.`
                ],
                result: `Testers rated its ease of use and functionality 7 to 9 out of 10, and several said better documentation would make it a 10. It met all but one of its design requirements and the client's expectations, and testers said it made building a story simpler. What they asked for next: clearer guides and more use of the 3D space around the reader. The whole process, with the research and test notes, is in my <a href="assets/docs/dava-koeswoyo-ar-story-builder-design-process.pdf" target="_blank" rel="noreferrer">design process document (PDF)</a>.`
            },
            screens: [
                {
                    label: "Story Maker graph",
                    image: "assets/game-gallery/ar-story-builder/02-story-graph.webp",
                    thumb: "assets/game-gallery/ar-story-builder/02-story-graph-thumb.webp"
                },
                {
                    label: "Building blocks guide",
                    image: "assets/game-gallery/ar-story-builder/03-building-blocks.webp",
                    thumb: "assets/game-gallery/ar-story-builder/03-building-blocks-thumb.webp"
                },
                {
                    label: "Story viewer scene",
                    image: "assets/game-gallery/ar-story-builder/04-story-viewer-scene.webp",
                    thumb: "assets/game-gallery/ar-story-builder/04-story-viewer-scene-thumb.webp"
                },
                {
                    label: "Example scene assets",
                    image: "assets/game-gallery/ar-story-builder/05-example-scene-assets.webp",
                    thumb: "assets/game-gallery/ar-story-builder/05-example-scene-assets-thumb.webp"
                }
            ],
            preview: {
                label: "unity 6 package - xr lab",
                screenshotUrl: "assets/game-gallery/ar-story-builder/04-story-viewer-scene.webp"
            }
        },

        vr: {
            medium: "xr",
            oneLiner: `VR minigames played just by looking, to keep children distracted and still while a nurse gives them an injection.`,
            context: "XR Lab, Hanze UAS · internship, 2-person team",
            name: "VRelax: Injection Distraction",
            type: "Serious Game - Healthcare VR",
            year: "2023 - 2024",
            role: ["Scrum Master & developer", "Main contact with the client and nurses"],
            client: ["VRelax", "For the nurses of Kinderthuiszorg Utrecht"],
            timeline: ["About 3 months", "October 2023 to January 2024"],
            stack: ["Unity", "C#", "Gaze interaction", "Scrum in Notion", "GitHub", "Playtesting"],
            cta: [
                "Read my internship portfolio (PDF)",
                "assets/docs/dava-koeswoyo-xr-lab-internship-portfolio.pdf"
            ],
            heroVideo: {
                webm: "assets/game-gallery/vrelax/demo.webm",
                mp4: "assets/game-gallery/vrelax/demo.mp4",
                poster: "assets/game-gallery/vrelax/demo-poster.webp",
                label: `Our first prototype: picking up a bee house just by looking at it and setting it down by the flowers`
            },
            caseStudy: {
                background: [
                    `VRelax makes VR relaxation for healthcare, mostly 360° videos, some with small interactive moments and breathing exercises. During my internship at the XR Lab of Hanze University of Applied Sciences, they asked us for something that would distract children while they get an injection. It was for the nurses of Kinderthuiszorg Utrecht, a children's home-care organisation, and VRelax wanted to learn from it what to add to their own product.`,
                    `I built it with one other intern. I was the Scrum Master and the main contact with VRelax and the nurses.`
                ],
                brief: `The children are 4 to 14, but their mental age varies even more than that, and an injection can take anywhere from 5 to 45 minutes. They need to sit still the whole time, so the nurses ruled out controllers: everything had to work through the headset alone, and the nurse had to be able to keep talking to the child.`,
                approach: [
                    `We had four days before the first meeting with VRelax, so instead of a prototype we researched how children relax and what stresses them, then brainstormed with the lab's other interns. We sorted every way of relaxing we could think of on two axes, how much you influence what happens and how much you focus, and turned each quarter into a game idea. VRelax's videos already covered the passive side, so we pitched the active one: a living world you can change, and free building.`,
                    `Three weeks later we showed VRelax a mood board and a first prototype, the clip above: pick up a bee house or flowers by looking at them, set them down, and bring the two together to make the flowers spread. They liked it and asked for more interactions to show the nurses.`,
                    `Two days after that we presented to the nurses in Utrecht, and that meeting changed the project. With mental ages that varied so much, one big game wouldn't fit every child. The nurses wanted many small games of different difficulty, like sorting things by colour for younger children or counting for older ones. We turned what they told us into six requirements, from seated, headset-only play to keeping the nurse in conversation with the child, and rebuilt the plan around small minigames.`,
                    `We worked in two-week sprints on a Notion board of user stories, with a main branch that always ran and a branch for every task. Before going back to the nurses I suggested testing with people outside the project, so we ran sessions at the Hanze. They turned up badly lit scenes, bugs, unclear tasks and a look-to-select that didn't work as well as it should, and we fixed them.`
                ],
                highlights: [
                    `Everything is played with a dot in the middle of your view: look at something long enough and it's selected. No controllers, so the child can sit still.`,
                    `Apple finding, which I built: look at an apple long enough and it drops into a bin in front of you. The number of apples and where they grow change every time.`,
                    `Balloon popping, which I built: balloons grow while you look at them and pop into confetti, in new colours until the injection is done. The nurse can narrow where they appear, so the child barely has to turn their head.`,
                    `Combining items, which I built from our first prototype: bring the bee house to the flowers and the garden fills with flowers and butterflies, or bring seeds to the chicken coop and out come the chickens.`,
                    `Matching shapes, which I built: pick two shapes that belong together. A wrong pair flashes red and a right pair disappears. Easy, medium and hard sets, from a sphere up to a duck, let the nurse fit it to the child.`,
                    `Two colouring games, which I bug-tested: colour the world freely from a paint bucket, or match the colours of a scene.`
                ],
                result: `On our second visit every nurse played it. They said they felt heard, because it did what they had asked for, and they found their own ways to make it harder, like asking a child to pop only the balloons of one colour. Their notes: a clearer dot, apples that are easier to select, a livelier space scene, and harder games for older children, since what we had suited about ages 3 to 6. We worked on that until the internship ended and then handed the prototype over for further development; what was done with it after that wasn't shared with us. The whole process is in my <a href="assets/docs/dava-koeswoyo-xr-lab-internship-portfolio.pdf" target="_blank" rel="noreferrer">internship portfolio (PDF)</a>.`
            },
            screens: [
                {
                    label: "Apple finding",
                    image: "assets/game-gallery/vrelax/01-apple-finding.webp",
                    thumb: "assets/game-gallery/vrelax/01-apple-finding-thumb.webp"
                },
                {
                    label: "Balloon popping",
                    image: "assets/game-gallery/vrelax/02-balloon-popping.webp",
                    thumb: "assets/game-gallery/vrelax/02-balloon-popping-thumb.webp"
                },
                {
                    label: "Combining items",
                    image: "assets/game-gallery/vrelax/03-combining-items.webp",
                    thumb: "assets/game-gallery/vrelax/03-combining-items-thumb.webp"
                },
                {
                    label: "Matching shapes",
                    image: "assets/game-gallery/vrelax/04-matching-shapes.webp",
                    thumb: "assets/game-gallery/vrelax/04-matching-shapes-thumb.webp"
                }
            ]
        },

        naturalselection: {
            medium: "experiment",
            name: "Natural Selection AI",
            oneLiner: `A Unity sandbox for evolution experiments: organisms inherit sense, size and speed, compete for food, and the population changes over the generations.`,
            context: "Coursework · Hanze UAS · solo",
            type: "Unity simulation",
            year: "2024",
            role: ["Solo developer", "Design, code and testing"],
            clientLabel: "Made for",
            client: ["Coursework", "Hanze UAS"],
            timeline: ["About 3 months", "August to November 2024, updated in 2026"],
            stack: ["Unity", "C#", "NavMesh", "CSV + Excel", "ScriptableObjects"],
            repoUrl: "https://github.com/davakoeswoyo/Natural-Selection-AI",
            heroVideo: {
                controls: true,
                mp4: "assets/game-gallery/natural-selection/walkthrough.mp4",
                poster: "assets/game-gallery/natural-selection/walkthrough-poster.webp",
                title: "Walkthrough, with sound",
                note: "10 min",
                label: "My 10-minute walkthrough of the simulation and the tests I ran with it, narrated"
            },
            caseStudy: {
                background: [
                    `I built Natural Selection AI on my own as a coursework project at Hanze University of Applied Sciences. I wanted an environment for experiments: change something about the world, see what happens to the population, and find out where its traits end up after a while.`,
                    `The course asked for the project, a video showing how I tested it (above, with my narration) and a toolbox explaining how anyone could rebuild it. In 2026 I reopened it to go through the code, make experiments quicker to set up and put it on GitHub.`
                ],
                brief: `Each organism has three traits, and each is a trade-off. Sense is how far it can detect food or danger, size decides who can eat whom, and speed is how fast it gets anywhere. All three cost energy, so a sharper, bigger, faster organism also has to eat more to stay alive.`,
                approach: [
                    `Each organism is run by its own simple AI with three choices: wander, go for food, or flee. It moves on Unity's NavMesh, eats food and any organism it's at least 30% bigger than, and runs from bigger ones that come within its senses. With enough energy saved up it produces a child and gives up part of its energy to do it, and at zero energy it dies.`,
                    `A child inherits its parent's traits with a small mutation, drawn from a bell curve around each value, as in nature. The cost of living is sense × size³ × speed² ÷ 2 per second, so size and speed get expensive quickly. A switch swaps that for a flat cost, and each trait can be turned off, so one trait can be tested at a time.`,
                    `All the settings live in one script with an explanation for each in the Unity editor, from starting population and traits to how much traits mutate and how fast food appears. Every birth is written to a CSV file with its traits and the population, which I charted in Excel, and the simulation can restart itself after a set time for as many runs as you want, so long tests run unattended.`,
                    `I ran a first test of 20 minutes on the default settings, then three more setups, each repeated over many automatic runs: 15 runs of 20 minutes, five hours, for a single setup.`
                ],
                highlights: [
                    `An organism's colour shows its traits: red for sense, green for size and blue for speed, mixed in proportion, so you can watch the population shift.`,
                    `Default settings, 20 minutes: the population grew enormously, and the organisms got bigger and slower.`,
                    `Second setup: every run spiked early and levelled off once the food it started with was gone, and no trait won out. The population kept a mix of strategies.`,
                    `Third setup: with enough food to keep growing, the population kept climbing, speed slowly lost out and sizes stayed all over the place.`,
                    `Last setup, with much wilder mutations in speed: the population boomed and crashed, every run grew bigger, and speed became useless. Many organisms ended up at the minimum speed and barely moved, which showed me a limit of the model: a mutation can't take a trait below 0.01.`,
                    `In 2026 I added 17 preset experiments and a live overlay that charts population, food and average traits while a run plays.`
                ],
                result: `There's no winner. A run goes on until the population dies out or settles into a balance that sustains itself. I kept the trait-based energy cost because it's closer to nature; with the flat cost, speed would have become the trait to have. What I'd add next is in my <a href="assets/docs/dava-koeswoyo-natural-selection-toolbox.pdf" target="_blank" rel="noreferrer">toolbox (PDF)</a>: organisms that learn instead of following fixed rules, a landscape with hills, trees and water instead of a flat plane, and more than one species. The code and presets are <a href="https://github.com/davakoeswoyo/Natural-Selection-AI" target="_blank" rel="noreferrer">on GitHub</a>.`
            },
            screens: [
                {
                    label: "The 2026 version's live overlay, early in a run: plenty of food",
                    image: "assets/game-gallery/natural-selection/01-early-run.webp",
                    thumb: "assets/game-gallery/natural-selection/01-early-run-thumb.webp"
                },
                {
                    label: "Later in the same run: food is scarce and organisms are bigger on average",
                    image: "assets/game-gallery/natural-selection/02-later-run.webp",
                    thumb: "assets/game-gallery/natural-selection/02-later-run-thumb.webp"
                }
            ],
            cta: ["Read the toolbox (PDF)", "assets/docs/dava-koeswoyo-natural-selection-toolbox.pdf"]
        },

        ramp: {
            medium: "experiment",
            name: "Ramp",
            oneLiner: `An endless runner for Android, inspired by Slope: steer a glowing ball down grid slopes by tapping either side of the screen.`,
            context: "Coursework · Hanze UAS · solo",
            type: "Android game",
            year: "2024",
            role: ["Solo developer", "Design, code and testing"],
            clientLabel: "Made for",
            client: ["Coursework", "Hanze UAS, mobile elective"],
            timeline: ["About 10 weeks", "Finished in July 2024"],
            stack: ["Unity", "C#", "Android", "URP", "Touch controls", "Playtesting"],
            cta: ["Email me to try it", "mailto:davakswy@gmail.com?subject=Ramp"],
            repoUrl: "https://github.com/davakoeswoyo/Ramp",
            caseStudy: {
                background: [
                    `Ramp comes from my mobile development elective at Hanze University of Applied Sciences, where the brief was to design and build a mobile game and get to know the mobile workflow and its UX problems.`,
                    `As a kid I loved Slope, the browser game where you steer a ball down an endless run of neon slopes, and I always wanted a version for my phone. So I made one.`
                ],
                brief: `I set myself requirements for it: run smoothly on every supported device, keep the screen to what's essential, use touch controls you understand straight away, fit every screen size, and, because the course required ads, make any ad optional and worth something to the player.`,
                approach: [
                    `To steer, you touch the left or right half of the screen. A joystick would have cluttered the screen, and splitting it in half works the same on any phone size.`,
                    `The level builds itself as you play: it picks the next section from a set of platforms, from jumps to stretches full of obstacles, and attaches it to the end of the last one. The background is built the same way, and every 20 platforms a boost pad speeds you up.`,
                    `I made the grid look with a shader in Unity's Universal Render Pipeline, with one colour per meaning: blue for the world and the ball, green for jumps and red for blocks that kill you. HDR colours and bloom make it glow. Anti-aliasing and a fixed DPI made it noticeably sharper on phones without slowing it down.`,
                    `Classmates and friends who study other things played it while I built it, and their feedback decided where the buttons and prompts went, their colours and what they said.`
                ],
                highlights: [
                    "A single score on screen while you play, counting the distance you've covered.",
                    `A tutorial prompt on the first platform that disappears once you hit your first boost pad.`,
                    `Boosts you can feel: a "Speed up!" prompt and a wider camera view when you hit one.`,
                    `A death screen with your score and high score, both saved on the phone, and Try again and Home buttons laid out after player feedback.`,
                    `The only ads were optional: a few seconds after a crash you could watch one to carry on, with a boost to get back to speed, or skip it.`,
                    `A title screen with your high score, a music toggle that's remembered, and a scrolling grid behind it, and every screen scales to fit the phone it's on.`
                ],
                result: `It met the requirements I set: it ran smoothly on the phones I tested it on, with a clean screen and simple controls. If you'd like to play it, <a href="mailto:davakswy@gmail.com?subject=Ramp">email me</a> and I'll send you the game.`
            }
        },
        biznify: {
            medium: "experiment",
            name: "Biznify",
            oneLiner: `A serious game prototype that teaches business models: buy buildings on a world map and link them into a supply chain. Made by a team of five for a lector in sustainable business.`,
            context: "Coursework · Hanze UAS · 5-person team",
            type: "Serious Game - Business Education",
            year: "2024",
            role: ["UI/UX design & team management", "Client contact, Scrum and user testing"],
            clientLabel: "Made for",
            client: ["A lector in sustainable business", "Hanze UAS, through coursework"],
            timeline: ["About 3 months", "Spring 2024, handed over in June"],
            stack: ["Unity", "C#", "UI/UX design", "Miro", "Scrum", "GitHub", "Usability testing"],
            repoUrl: "https://github.com/KGeri97/IWP",
            caseStudy: {
                background: [
                    `Biznify was a team project at Hanze University of Applied Sciences. Five of us worked on it as Business Wizards, for a real client: a lector in sustainable business whose research is about designing business models.`,
                    `His question was how a serious game could help people explore new business models.`
                ],
                brief: `We turned that into a design challenge: an interactive product that helps people in business understand business models, see how one change ripples through the rest, and come up with new ones. It was meant for business developers, entrepreneurs and business students in their third or fourth year.`,
                approach: [
                    `We started with desk research and interviews with the client and experts, and turned what we learned into design requirements: real examples, a model you can adapt to any business, a clear view of how each part affects the others, and an interface you understand without reading much. We ranked them with MoSCoW, voting with planning poker.`,
                    `After a Lotus Blossom brainstorm each of us made concepts. I made two of the six. We scored them against the requirements in a weighted matrix and the client chose. The final concept wasn't mine, but I helped shape it into the game: a world map where you buy buildings and connect them into a value chain, so you can see how goods and value move between businesses.`,
                    `I designed the UI and UX and built most of it into the game in Unity: the HUD, the buy menu, building mode, and the warehouse, assembly, factory and store buildings with a panel for each. After every test round I reworked it from the testers' feedback.`,
                    `I was also the team's main contact with the client. I ran our Scrum, organised the team meetings and kept everyone going when we fell behind.`,
                    `I set up the gameplay tests and found the people for them. Over the project 18 people played it: the client, our two coaches, five classmates in two demos, a business student twice, and nine business students and professionals in a structured session with set tasks. In think-aloud sessions we let people play without instructions and only helped once they were stuck.`
                ],
                highlights: [
                    `A paper prototype first: the client moved pawns along supply routes on a printed world map, and we changed the idea with him before any code was written.`,
                    `Three rounds in Unity: first, buildings passing goods along transfer lines; then the buildings you can buy, the HUD and the menus; then a reworked UI based on the tests.`,
                    `An example chain to build: knife handles made in one place, blades in another, both shipped to an assembly building that turns them into knives.`,
                    `Testing between rounds led to a controls screen, menus that work the same way, and letting players choose where to place a building instead of it landing at random.`,
                    `The final tests showed what still needed work: players clicked the continents and waited, missed the build button and asked for a tutorial.`
                ],
                result: `The client really liked it: it did what he wanted, showing how a business model works by letting you build one. It wasn't finished, because we ran out of time before we could add revenue, real-world events that disrupt the chain and a working HUD (the one in the prototype is a placeholder). We handed over our recommendations for finishing it: a tutorial, more information on each building, a bigger build button and a delivery system that shows the logistics. The code is <a href="https://github.com/KGeri97/IWP" target="_blank" rel="noreferrer">on GitHub</a>.`
            },
            screens: [
                {
                    label: "The final prototype: a knife supply chain across Europe and Africa, with a factory's panel open",
                    image: "assets/game-gallery/biznify/01-supply-chain.webp",
                    thumb: "assets/game-gallery/biznify/01-supply-chain-thumb.webp"
                },
                {
                    label: "Second round: picking a continent and buying a building",
                    image: "assets/game-gallery/biznify/02-buy-buildings.webp",
                    thumb: "assets/game-gallery/biznify/02-buy-buildings-thumb.webp"
                },
                {
                    label: "First round: buildings passing goods along transfer lines",
                    image: "assets/game-gallery/biznify/03-first-prototype.webp",
                    thumb: "assets/game-gallery/biznify/03-first-prototype-thumb.webp"
                },
                {
                    label: "The controls screen, added after testers didn't know how to move around the map",
                    image: "assets/game-gallery/biznify/04-controls.webp",
                    thumb: "assets/game-gallery/biznify/04-controls-thumb.webp"
                }
            ]
        }
    }
};
