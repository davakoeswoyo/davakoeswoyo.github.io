// Every project lives in one collection, shown in this order.
// medium picks the homepage group: "web", "systems", "xr" or "experiment".
// oneLiner is the card text; descSections and roleSections fill the project view.
// Leave year empty to hide it. Adding an entry here is all the homepage needs.
// liveEmbed: the live site allows being shown inside this page (Squarespace and logged-in apps don't).
window.portfolioData = {
    work: {
        nasaru: {
            medium: "web",
            name: "Nasaru Child Foundation",
            oneLiner: `A site for a children's education foundation in Tanzania to win supporters and take donations, designed and built on my own.`,
            // role, client and timeline: a string, or [main line, smaller note]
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
            oneLiner: `A calm, personal site for a life coach, built in WordPress from a Figma design.`,
            context: "Built through Ascend Marketing",
            name: "Coaching by Dani",
            type: "Life coaching website",
            year: "2025 - 2026",
            stack: ["WordPress", "Figma", "PHP", "CSS", "Custom Theme"],
            liveUrl: "https://coachingbydani.nl",
            liveEmbed: true,
            descSections: [
                {
                    body: [
                        `<strong>For Coaching by Dani</strong>, the goal was to create a warm and personal website that feels calm, trustworthy, and easy to navigate. The site was designed to clearly introduce Dani, explain her services, and make it simple for visitors to understand the value of her coaching and book a session.`,
                        `Coaching by Dani focuses on personal growth, finding direction, and creating more clarity in everyday life. Because of that, the website needed to do more than just present information. It had to reflect the same soft, approachable, and human tone that defines the practice itself.`,
                        `With a calm visual style, clear structure, and an easy-to-follow layout, the website now gives the brand a professional digital presence. Visitors can quickly get a complete picture of the services, the approach, and the personality behind the business.`
                    ]
                }
            ],
            roleSections: [
                {
                    body: `<strong>Web developer.</strong> Translated the design into a custom WordPress build, shaping layout, visual hierarchy, and front-end polish for a coaching-focused brand.`
                }
            ],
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
            oneLiner: `The agency's own site: services, case studies and lead forms, built to grow with them.`,
            context: "Built through Ascend Marketing",
            name: "Ascend Marketing",
            type: "Marketing agency website",
            year: "2025 - present",
            stack: [
                "WordPress",
                "UI/UX Design",
                "HTML",
                "CSS",
                "JavaScript",
                "Responsive Design",
                "Performance Optimization"
            ],
            liveUrl: "https://ascendmarketing.nl",
            liveEmbed: true,
            heroImagePosition: "center 19%",
            descSections: [
                {
                    body: [
                        `Ascend Marketing required a professional online presence that would clearly communicate their services, showcase previous work, and convert visitors into qualified leads.`,
                        `The goal was to create a modern, scalable website that establishes trust, highlights expertise, and supports ongoing business growth through a clear and intuitive user experience.`
                    ]
                },
                {
                    title: "Approach",
                    body: [
                        `The website was designed around a conversion-focused user journey, ensuring visitors could quickly understand Ascend Marketing's services, explore case studies, and take action. A clean visual language, large typography, generous spacing, and a high-contrast aesthetic were used to create a professional agency presence while maintaining clarity and readability across all devices.`,
                        `Special attention was given to information hierarchy and navigation, allowing users to move seamlessly between service offerings, case studies, blog content, and contact opportunities. The structure was built to support future growth, making it easy to add new content, services, and marketing materials without requiring significant redevelopment.`
                    ]
                },
                {
                    title: "Challenges",
                    body: `One of the primary challenges was balancing visual impact with content-heavy sections. The website needed to communicate multiple service offerings, establish credibility through client work, and encourage inquiries without overwhelming visitors. This was addressed through modular content sections, consistent call-to-action placement, clear navigation patterns, and a responsive layout that adapts smoothly across desktop and mobile devices.`
                },
                {
                    title: "Solution",
                    body: [
                        `A custom WordPress website was designed and developed to provide a professional, scalable platform for Ascend Marketing. The site combines strong visual presentation with practical business functionality, creating a user experience focused on trust, clarity, and lead generation.`,
                        `Interactive elements and subtle animations were implemented to enhance engagement while maintaining a clean and professional appearance.`
                    ]
                },
                {
                    title: "Outcome",
                    body: `The final result provides Ascend Marketing with a modern digital platform that effectively communicates their services, showcases their expertise, and supports client acquisition efforts. Built with scalability in mind, the website enables future expansion through additional content, case studies, and service offerings while maintaining a consistent and professional user experience.`
                }
            ],
            roleSections: [
                {
                    title: "Responsibilities",
                    body: `<strong>Web designer and WordPress developer.</strong> Web design, UI/UX design, front-end development, WordPress development, content integration, performance optimization, and responsive implementation.`
                },
                {
                    title: "Key Features",
                    list: [
                        "Custom responsive website design",
                        "Service-focused landing pages",
                        "Animated statistics and counters",
                        "Partner and client showcase sections",
                        "Case study presentation system",
                        "Blog and content management functionality",
                        "Mobile navigation overlay",
                        "Contact and lead generation forms",
                        "Scroll-triggered interactions and animations",
                        "Search engine friendly site structure",
                        "Easily maintainable content architecture"
                    ]
                }
            ],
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
            oneLiner: `A Squarespace site for a restaurant and long-stay rooms in Canggu, with bookings and food orders on WhatsApp.`,
            context: "Built through Ascend Marketing",
            name: "Flex Kitchen & Living",
            type: "Hospitality website",
            year: "2025",
            stack: ["Squarespace"],
            liveUrl: "https://www.flexlivingbali.com/home",
            descSections: [
                {
                    body: `Flex Kitchen & Living is a restaurant and long-stay rooms under one roof in Canggu, Bali. Flex Living rents four fully equipped rooms for short and long stays, Flex Kitchen is the restaurant on site, and the brand also runs two private pole studios.`
                }
            ],
            roleSections: [
                {
                    body: `<strong>Web developer.</strong> Built the site in Squarespace: a home page for the whole brand, a Kitchen page with the full menu, and a Living page that presents each room with its size, guests and price. Bookings and food orders go straight to the right WhatsApp number. It replaced an earlier WordPress site I also built.`
                }
            ],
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
            oneLiner: `A bilingual site for a spa, café and nail studio with three locations in Uluwatu, designed and built on my own.`,
            context: "Independent · design to launch",
            name: "Laïa",
            type: "Brand website",
            year: "2026",
            stack: ["HTML", "CSS", "JavaScript", "Vercel", "Custom design"],
            liveUrl: "https://laiabali.com",
            liveEmbed: true,
            descSections: [
                {
                    body: `Laïa is a spa, café and nail studio with three locations on Bali's Bukit Peninsula: a café and spa in Ungasan, a spa and nail studio in Pecatu, and a spa at Aluka in Bingin. I own and run the café.`
                }
            ],
            roleSections: [
                {
                    body: `<strong>Designer and web developer.</strong> Designed the site and built it by hand in HTML, CSS and JavaScript, hosted on Vercel. Each location has its own page with opening hours, menus and prices, directions and one-tap booking on WhatsApp, and the whole site is available in English and Indonesian.`
                }
            ],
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
            oneLiner: `An offline-first notes app that keeps working with no connection and syncs cleanly when one returns.`,
            context: "Personal project",
            type: "Notes app",
            year: "2026",
            stack: ["React", "TypeScript", "Vite", "Supabase"],
            liveUrl: "https://loom.davakoeswoyo.com",
            descSections: [
                {
                    body: [
                        `An offline-first notes app with a local read cache and a separate write queue, so it keeps working with no connection and reconciles when the connection returns.`,
                        "Shipped to web, to desktop through Electron, and to Android as a PWA."
                    ]
                }
            ],
            roleSections: [
                {
                    body: `<strong>Solo developer.</strong> Designed and built the app and its sync model.`
                }
            ],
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
            oneLiner: `A self-hosted photo library, document archive and local LLM, private to my own network.`,
            context: "Personal project · built with Claude Code",
            type: "Self-hosted infrastructure",
            year: "2026",
            stack: ["Ubuntu", "Docker", "Tailscale", "PostgreSQL"],
            descSections: [
                {
                    body: [
                        `A self-hosted server running local LLM inference, an ~11,500-photo library migrated from an 86 GB Google Takeout with zero errors, and a document archive. Everything is private to a Tailscale network with no open ports.`,
                        "Built and operated with Claude Code (AI-assisted)."
                    ]
                }
            ],
            roleSections: [
                {
                    body: [
                        `<strong>Built and operated with Claude Code.</strong> Designed 16 health and alerting checks, including a dead-man's switch for the alerter itself.`,
                        `After a power cut, found three services running on empty data because Docker started before the storage mounted. Took two backups first, recovered the data, and added a check and a boot-order fix.`
                    ]
                }
            ],
            screens: [],
            preview: {}
        },

        ar: {
            medium: "xr",
            oneLiner: `A Unity package that lets students build interactive AR storybooks without writing the tooling.`,
            context: "XR Lab, Hanze UAS · solo graduation project",
            name: "AR Story Builder",
            type: "Unity Package - AR Storytelling Tool",
            year: "2024 - 2025",
            stack: [
                "Unity 6",
                "C#",
                "AR Foundation",
                "Visual Scripting",
                "Tool Design",
                "Interaction Design",
                "UX Research",
                "Usability Testing",
                "Documentation"
            ],
            heroImage: "assets/game-gallery/ar-story-builder/01-story-map.webp",
            descSections: [
                {
                    body: [
                        `<strong>Graduation project for XR Lab at Hanze University of Applied Sciences.</strong> I designed and built a Unity package that helps students create interactive AR storybooks without having to build the tooling from scratch. The package combines a visual-scripting Story Maker, reusable interaction systems, AR scene setup, templates, example scenes, and onboarding so developers can structure branching pages, attach visuals, and bring stories into AR faster.`,
                        `The concept was shaped by desk research, interviews with Game Design and Game Technologies students, and multiple prototyping rounds. The final tool met the client's expectations and testers rated its ease of use and functionality between 7 and 9 out of 10, consistently valuing how much it streamlined the story-making process.`
                    ]
                }
            ],
            roleSections: [
                {
                    body: [
                        `<strong>Solo designer, researcher, and Unity developer.</strong> I defined the design requirements, interviewed target users, translated the findings into the concept, and built the full prototype in Unity and C#. My work included the visual-scripting Story Maker, page data flow with ScriptableObjects, a Story Viewer prefab, an interaction manager with reusable interaction classes, AR scene integration, end-user onboarding, tooltips, templates, example stories, and installation/documentation support.`,
                        `This project shows strengths in Unity tooling, AR Foundation integration, systems design, UX design, onboarding, research-driven iteration, and one-on-one usability testing.`
                    ]
                }
            ],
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
