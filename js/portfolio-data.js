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
            preview: { screenshotUrl: "assets/site-gallery/nasaru/01-home-card.webp" }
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
            preview: { screenshotUrl: "assets/site-gallery/flex/01-home-card.webp" }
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
                result: `Guests no longer complain that the site is confusing, it is far easier to maintain, and many more bookings now come in through it, helped by Laïa's ads pointing to it.`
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
            preview: { screenshotUrl: "assets/site-gallery/laia/01-home-card.webp" }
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
            context: "Personal project · built with Claude Code",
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
                    image: "assets/game-gallery/ar-story-builder/02-story-graph.webp"
                },
                {
                    label: "Building blocks guide",
                    image: "assets/game-gallery/ar-story-builder/03-building-blocks.webp"
                },
                {
                    label: "Story viewer scene",
                    image: "assets/game-gallery/ar-story-builder/04-story-viewer-scene.webp"
                },
                {
                    label: "Example scene assets",
                    image: "assets/game-gallery/ar-story-builder/05-example-scene-assets.webp"
                }
            ],
            preview: {
                label: "unity 6 package - xr lab",
                screenshotUrl: "assets/game-gallery/ar-story-builder/04-story-viewer-scene.webp"
            }
        },

        vr: {
            medium: "xr",
            oneLiner: `Six gaze-controlled VR minigames that calm children during vaccinations.`,
            context: "XR Lab, Hanze UAS · Scrum Master, 6-person team",
            name: "VR Vaccination Games",
            type: "Serious Game - Healthcare VR",
            year: "2022 - 2023",
            stack: ["Unity 3D", "VR", "UX Research", "Serious Games", "Scrum", "Playtesting"],
            heroHtml: `<div style="background:#0a0e1a;width:100%;height:100%;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px"><div style="color:#6478ff;font-size:10px;letter-spacing:3px">VR VACCINATION GAME</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;width:100%;max-width:300px"><div style="background:#111320;border:1px solid rgba(100,120,255,.2);border-radius:8px;padding:14px;text-align:center"><div style="font-size:24px;margin-bottom:6px">&#129419;</div><div style="color:#c8d0ff;font-size:9px">Butterfly</div></div><div style="background:#111320;border:1px solid rgba(100,120,255,.2);border-radius:8px;padding:14px;text-align:center"><div style="font-size:24px;margin-bottom:6px">&#128032;</div><div style="color:#c8d0ff;font-size:9px">Fish Tank</div></div><div style="background:#111320;border:1px solid rgba(100,120,255,.2);border-radius:8px;padding:14px;text-align:center"><div style="font-size:24px;margin-bottom:6px">&#11088;</div><div style="color:#c8d0ff;font-size:9px">Stars</div></div></div></div>`,
            descSections: [
                {
                    body: `A set of <strong>6 Unity VR gaze-based minigames</strong> designed to help distract children during vaccinations. The experiences were built for healthcare settings, with simple interactions, low friction onboarding, and calming feedback loops tailored for young users.`
                }
            ],
            roleSections: [
                {
                    body: `<strong>Scrum Master of a 6-person team at XR Lab, Netherlands.</strong> Scheduled and conducted playtests with healthcare professionals, managed sprints, and translated user feedback directly into design and gameplay improvements.`
                }
            ],
            screens: [
                {
                    label: "Game selection screen",
                    html: `<div style="background:#0a0e1a;width:100%;height:100%;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px"><div style="color:#6478ff;font-size:9px;letter-spacing:3px">SELECT A GAME</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:100%"><div style="background:#111320;border:1px solid rgba(100,120,255,.15);border-radius:6px;padding:8px;text-align:center"><div style="font-size:16px;margin-bottom:3px">&#129419;</div><div style="color:#c8d0ff;font-size:8px">Butterfly</div><div style="color:#4a5080;font-size:7px">Easy</div></div><div style="background:#111320;border:1px solid rgba(100,120,255,.15);border-radius:6px;padding:8px;text-align:center"><div style="font-size:16px;margin-bottom:3px">&#128032;</div><div style="color:#c8d0ff;font-size:8px">Fish Tank</div><div style="color:#4a5080;font-size:7px">Medium</div></div><div style="background:#111320;border:1px solid rgba(100,120,255,.15);border-radius:6px;padding:8px;text-align:center"><div style="font-size:16px;margin-bottom:3px">&#128640;</div><div style="color:#c8d0ff;font-size:8px">Space</div><div style="color:#4a5080;font-size:7px">Hard</div></div></div></div>`
                },
                {
                    label: "In-game view",
                    html: `<div style="background:#0d1520;width:100%;height:100%;position:relative;overflow:hidden"><div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,#1a2a40,#0d1520)"></div><div style="position:absolute;top:10px;left:12px;right:12px;display:flex;justify-content:space-between"><div style="background:rgba(100,120,255,.15);border:1px solid rgba(100,120,255,.2);border-radius:10px;padding:4px 10px;font-size:8px;color:#6478ff;font-family:sans-serif">Score: 12</div><div style="background:rgba(100,120,255,.15);border:1px solid rgba(100,120,255,.2);border-radius:10px;padding:4px 10px;font-size:8px;color:#c8d0ff;font-family:sans-serif">0:42</div></div><div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:32px">&#129419;</div><div style="position:absolute;top:30%;left:25%;font-size:18px;opacity:.6">&#129419;</div><div style="position:absolute;top:60%;left:70%;font-size:14px;opacity:.4">&#129419;</div></div>`
                }
            ],
            preview: {
                label: "unity vr - xr lab",
                html: `<div style="background:#0a0e1a;width:100%;height:100%;font-family:sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px"><div style="color:#6478ff;font-size:9px;letter-spacing:3px;margin-bottom:4px">VR GAME LOBBY</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:100%"><div style="background:#111320;border:1px solid rgba(100,120,255,.2);border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px;margin-bottom:4px">&#129419;</div><div style="color:#c8d0ff;font-size:8px">Butterfly</div></div><div style="background:#111320;border:1px solid rgba(100,120,255,.2);border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px;margin-bottom:4px">&#128032;</div><div style="color:#c8d0ff;font-size:8px">Fish Tank</div></div><div style="background:#111320;border:1px solid rgba(100,120,255,.2);border-radius:6px;padding:10px;text-align:center"><div style="font-size:20px;margin-bottom:4px">&#128640;</div><div style="color:#c8d0ff;font-size:8px">Space</div></div></div><div style="background:rgba(100,120,255,.1);border:1px solid rgba(100,120,255,.2);border-radius:20px;padding:5px 14px;font-size:9px;color:#6478ff;letter-spacing:1px">GAZE CONTROLLED</div></div>`
            }
        },

        naturalselection: {
            medium: "experiment",
            name: "Natural Selection AI",
            oneLiner: `A Unity sandbox where organisms inherit sense, size and speed, compete for food and evolve.`,
            context: "Coursework · Hanze UAS",
            type: "Unity simulation",
            year: "2023 - 2024",
            stack: ["Unity", "C#", "NavMesh"],
            repoUrl: "https://github.com/davakoeswoyo/Natural-Selection-AI",
            descSections: [
                {
                    body: `A Unity simulation where simple organisms search for food, gain energy, reproduce and die. Children inherit slightly mutated traits, so populations shift as different traits become more or less useful.`
                }
            ],
            roleSections: [
                {
                    body: `<strong>Solo developer.</strong> Built the simulation and its configurable experiments.`
                }
            ],
            screens: [],
            preview: {}
        },

        ramp: {
            medium: "experiment",
            name: "Ramp",
            oneLiner: `A Unity mobile game for Android with score tracking and procedurally generated levels.`,
            context: "Coursework · Hanze UAS · in revision",
            type: "Android game",
            year: "2023 - 2024",
            stack: ["Unity 6", "C#", "Android"],
            repoUrl: "https://github.com/davakoeswoyo/Ramp",
            descSections: [
                {
                    body: `A Unity 6 mobile game for Android with score tracking and procedurally generated levels and backgrounds. Currently being revised, with reworked movement.`
                }
            ],
            roleSections: [
                {
                    body: `<strong>Solo developer.</strong> Designed and built the game.`
                }
            ],
            screens: [],
            preview: {}
        }
    }
};
