import React, { Component } from 'react';
import ReactGA from 'react-ga4';

export class AboutSiaum extends Component {

    constructor() {
        super();
        this.screens = {};
        this.state = {
            screen: () => { },
            active_screen: "about", // by default 'about' screen is active
            navbar: false,
        }
    }

    componentDidMount() {
        this.screens = {
            "about": <About />,
            "education": <Education />,
            "skills": <Skills />,
            "experience": <Experience />,
            "projects": <Projects />,
            "resume": <Resume />,
        }

        let lastVisitedScreen = localStorage.getItem("about-section");
        if (lastVisitedScreen === null || lastVisitedScreen === undefined) {
            lastVisitedScreen = "about";
        }

        // focus last visited screen
        this.changeScreen(document.getElementById(lastVisitedScreen));
    }

    changeScreen = (e) => {
        const screen = e.id || e.target.id;

        // store this state
        localStorage.setItem("about-section", screen);

        // google analytics
        ReactGA.send({ hitType: "pageview", page: `/${screen}`, title: "Custom Title" });


        this.setState({
            screen: this.screens[screen],
            active_screen: screen
        });
    }

    showNavBar = () => {
        this.setState({ navbar: !this.state.navbar });
    }

    renderNavLinks = () => {
        return (
            <>
                <div id="about" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "about" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="about siaum" src="./themes/Yaru/status/about.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">About Me</span>
                </div>
                <div id="education" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "education" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="saium's education" src="./themes/Yaru/status/education.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Education</span>
                </div>
                <div id="skills" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "skills" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="skills" src="./themes/Yaru/status/skills.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Skills</span>
                </div>
                <div id="experience" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "experience" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="experience" src="./themes/Yaru/status/experience.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Experience</span>
                </div>
                <div id="projects" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "projects" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="projects" src="./themes/Yaru/status/projects.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Projects</span>
                </div>
                <div id="resume" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "resume" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="resume" src="./themes/Yaru/status/download.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Resume</span>
                </div>
                <div className='my-0.5 w-28 md:w-full h-8 px-2 md:px-2.5 flex items-center justify-center text-xs text-gray-200'>
                    Available for Backend Engineering opportunities and ERP development roles.
                </div>
            </>
        );
    }

    render() {
        return (
            <div className="w-full h-full flex bg-ub-cool-grey text-white select-none relative">
                <div className="md:flex hidden flex-col w-1/4 md:w-1/5 text-sm overflow-y-auto windowMainScreen border-r border-black">
                    {this.renderNavLinks()}
                </div>
                <div onClick={this.showNavBar} className="md:hidden flex flex-col items-center justify-center absolute bg-ub-cool-grey rounded w-6 h-6 top-1 left-1">
                    <div className=" w-3.5 border-t border-white"></div>
                    <div className=" w-3.5 border-t border-white" style={{ marginTop: "2pt", marginBottom: "2pt" }}></div>
                    <div className=" w-3.5 border-t border-white"></div>
                    <div className={(this.state.navbar ? " visible animateShow z-30 " : " invisible ") + " md:hidden text-xs absolute bg-ub-cool-grey py-0.5 px-1 rounded-sm top-full mt-1 left-0 shadow border-black border border-opacity-20"}>
                        {this.renderNavLinks()}
                    </div>
                </div>
                <div className="flex flex-col w-3/4 md:w-4/5 justify-start items-center flex-grow bg-ub-grey overflow-y-auto windowMainScreen">
                    {this.state.screen}
                </div>
            </div>
        );
    }
}

export default AboutSiaum;

export const displayAboutSiaum = () => {
    return <AboutSiaum />;
}


function About() {
    return (
        <>
            <div className="w-20 md:w-28 my-4 rounded-full overflow-hidden">
                <img className="w-full" src="./images/logos/saium_logo_orange.png" alt="Saium Hossain Logo" />
            </div>
            <div className=" mt-4 md:mt-8 text-lg md:text-2xl text-center px-1">
                <div>my name is <span className="font-bold">Saium Hossain</span> ,</div>
                <div className="font-normal ml-1">I'm a <span className="text-pink-600 font-bold">Backend Software Engineer!</span></div>
            </div>
            <div className=" mt-4 relative md:my-8 pt-px bg-white w-32 md:w-48">
                <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-0"></div>
                <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-0"></div>
            </div>
            <ul className=" mt-4 leading-tight tracking-tight text-sm md:text-base w-5/6 md:w-3/4 emoji-list">
                <li className=" list-pc">Backend Software Engineer with 4+ years of experience building scalable backend systems using Python, Django, Django REST Framework, and FastAPI. I specialize in ERP, CRM, CMS, and financial software backed by PostgreSQL, Docker, Jenkins, Linux, AWS, and CI/CD. ( Hit me up <a className='text-underline' href='mailto:saimhossain518@gmail.com'><u>@saimhossain518@gmail.com</u></a> or find me on <a className='text-underline' href='https://www.linkedin.com/in/saium-hossain-289869b3/' target='_blank' rel='noreferrer'><u>LinkedIn</u></a> )</li>
                <li className=" mt-3 list-building">I design clean architecture and automate business workflows through REST APIs, third-party integrations, and backend services.</li>
                <li className=" mt-3 list-time">I currently build ERP and student management platforms, integrate external APIs, and deploy production-grade systems with Docker, Jenkins, RabbitMQ, Celery, and AWS.</li>
                <li className=" mt-3 list-star">I am eager to apply my Python expertise to Odoo ERP development and backend automation for business applications.</li>
            </ul>
        </>
    )
}
function Education() {
    return (
        <>
            <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
                Education
                <div className="absolute pt-px bg-white mt-px top-full w-full">
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
                </div>
            </div>
            <ul className=" w-10/12  mt-4 ml-4 px-0 md:px-1">
                <li className="list-disc">
                    <div className=" text-lg md:text-xl text-left font-bold leading-tight">
                        B.Sc. in Computer Science & Engineering, IUBAT
                    </div>
                    <div className=" text-sm text-gray-400 mt-0.5">Graduated 2022</div>
                    <div className=" text-sm md:text-base">CGPA: 3.28 / 4.00</div>
                </li>
                <li className="list-disc">
                    <div className=" text-lg md:text-xl mt-4 text-left font-bold leading-tight">
                        HSC
                    </div>
                    <div className=" text-sm text-gray-400 mt-0.5">Completed 2011</div>
                    <div className=" text-sm md:text-base">GPA: 5.00 / 5.00</div>
                </li>
                <li className="list-disc mt-5">
                    <div className=" text-lg md:text-xl text-left font-bold leading-tight">
                        SSC
                    </div>
                    <div className=" text-sm text-gray-400 mt-0.5">Completed 2009</div>
                    <div className=" text-sm md:text-base">GPA: 5.00 / 5.00</div>
                </li>
            </ul>
        </>
    )
}
function Skills() {
    return (
        <>
            <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
                Technical Skills
                <div className="absolute pt-px bg-white mt-px top-full w-full">
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
                </div>
            </div>
            <ul className=" tracking-tight text-sm md:text-base w-10/12 emoji-list">
                <li className=" list-arrow text-sm md:text-base mt-4 leading-tight tracking-tight">
                    I build backend systems for ERP, CRM, CMS, REST APIs, third-party integrations, and workflow automation.
                </li>
                <li className=" list-arrow text-sm md:text-base mt-4 leading-tight tracking-tight">
                    <div>My core competencies are <strong className="text-ubt-gedit-orange">Python backend development, ERP applications, and scalable API design.</strong></div>
                </li>
                <li className=" list-arrow text-sm md:text-base mt-4 leading-tight tracking-tight">
                    <div>Here are the technologies I use most often</div>
                </li>
            </ul>
            <div className="w-full md:w-10/12 flex mt-4">
                <div className=" text-sm text-center md:text-base w-1/2 font-bold">Languages & Tools</div>
                <div className=" text-sm text-center md:text-base w-1/2 font-bold">Frameworks & Libraries</div>
            </div>
            <div className="w-full md:w-10/12 flex justify-center items-start font-bold text-center">
                <div className="px-2 w-1/2">
                    <div className="flex flex-wrap justify-center items-start w-full mt-2">
                        <img className="m-1" src="https://img.shields.io/badge/-JavaScript-%23F7DF1C?style=flat&logo=javascript&logoColor=000000&labelColor=%23F7DF1C&color=%23FFCE5A" alt="Saium JavaScript" />
                        <img className="m-1" src="https://img.shields.io/badge/C%2B%2B-00599C?style=flat&logo=c%2B%2B&logoColor=white" alt="Saium C++" />
                        <img className="m-1" src="http://img.shields.io/badge/-Python-3776AB?style=flat&logo=python&logoColor=ffffff" alt="Saium Python" />
                        <img className="m-1" src="https://img.shields.io/badge/-HTML5-%23E44D27?style=flat&logo=html5&logoColor=ffffff" alt="Saium HTML" />
                        <img src="https://img.shields.io/badge/-CSS3-%231572B6?style=flat&logo=css3&logoColor=ffffff" alt="Saium CSS3" className="m-1" />
                        <img src="https://img.shields.io/badge/-Git-%23F05032?style=flat&logo=git&logoColor=%23ffffff" alt="Saium Git" className="m-1" />
                        <img src="https://img.shields.io/badge/-Docker-%230DB7ED?style=flat&logo=docker&logoColor=ffffff" alt="Saium Docker" className="m-1" />
                        <img src="https://img.shields.io/badge/-PostgreSQL-%23336791?style=flat&logo=postgresql&logoColor=ffffff" alt="Saium PostgreSQL" className="m-1" />
                    </div>
                </div>
                <div className="px-2 flex flex-wrap items-start w-1/2">
                    <div className="flex flex-wrap justify-center items-start w-full mt-2">
                        <img className=" m-1" src="https://img.shields.io/badge/Django-092E20?style=flat&logo=django&logoColor=ffffff" alt="Saium Django" />
                        <img className=" m-1" src="https://img.shields.io/badge/DRF-092E20?style=flat&logo=django&logoColor=ffffff" alt="Saium Django REST Framework" />
                        <img className="m-1" src="https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=ffffff" alt="Saium FastAPI" />
                        <img className="m-1" src="https://img.shields.io/badge/RabbitMQ-FF6600?style=flat&logo=rabbitmq&logoColor=ffffff" alt="Saium RabbitMQ" />
                        <img className="m-1" src="https://img.shields.io/badge/Celery-2F9F95?style=flat&logo=celery&logoColor=ffffff" alt="Saium Celery" />
                        <img src="https://img.shields.io/badge/AWS-232F3E?style=flat&logo=amazon-aws&logoColor=ffffff" alt="Saium AWS" className="m-1" />
                        <img className="m-1" src="https://img.shields.io/badge/Supabase-00F6FF?style=flat&logo=supabase&logoColor=000000" alt="Saium Supabase" />
                        <img className="m-1" src="https://img.shields.io/badge/PostgreSQL-%23336791?style=flat&logo=postgresql&logoColor=ffffff" alt="Saium PostgreSQL" />
                        <img className="m-1" src="https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=ffffff" alt="Saium MySQL" />
                        <img className="m-1" src="https://img.shields.io/badge/MongoDB-%2347A248?style=flat&logo=mongodb&logoColor=ffffff" alt="Saium MongoDB" />
                    </div>
                </div>
            </div>
            <ul className=" tracking-tight text-sm md:text-base w-10/12 emoji-list mt-4">
                <li className=" list-arrow text-sm md:text-base mt-4 leading-tight tracking-tight">
                    <span>And of course,</span> <img className=" inline ml-1" src="http://img.shields.io/badge/-Linux-0078D6?style=plastic&logo=linux&logoColor=ffffff" alt="Linux" /> <span>!</span>
                </li>
            </ul>
        </>
    )
}

function Experience() {
    const experience_list = [
        {
            title: "Backend Software Engineer",
            company: "MH Global Group",
            duration: "Feb 2025 – Present",
            points: [
                "Develop scalable ERP, CRM, and Student Management systems using FastAPI.",
                "Designed PostgreSQL database architecture and optimized queries.",
                "Integrated Facebook Marketing API for campaign automation.",
                "Developed REST APIs and collaborated with business stakeholders.",
                "Built frontend modules using Next.js and maintained Git workflow and deployment pipelines.",
            ],
        },
        {
            title: "Python Django Developer",
            company: "TechForing Ltd.",
            duration: "Jan 2023 – Feb 2025",
            points: [
                "Developed enterprise CMS, ERP, and financial software.",
                "Built REST APIs using Django REST Framework.",
                "Integrated Bitrix24, GitHub, Facebook, Katra, and payment APIs.",
                "Optimized PostgreSQL/MySQL databases.",
                "Managed deployments with Docker, Jenkins, RabbitMQ, Celery, AWS, and Cloudflare.",
            ],
        },
        {
            title: "Python Developer (Freelance)",
            company: "Remote",
            duration: "Jan 2022 – Jul 2022",
            points: [
                "Developed FastAPI backend services.",
                "Built SaaS CMS solutions.",
                "Integrated AI-powered chat services.",
                "Managed MySQL and MongoDB databases.",
            ],
        },
    ];

    return (
        <>
            <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
                Work Experience
                <div className="absolute pt-px bg-white mt-px top-full w-full">
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
                </div>
            </div>
            {
                experience_list.map((job, index) => {
                    return (
                        <div key={index} className="w-full px-4">
                            <div className="w-full py-1.5 px-2 my-2 border border-gray-50 border-opacity-10 rounded hover:bg-gray-50 hover:bg-opacity-5">
                                <div className="flex flex-wrap justify-between items-center">
                                    <div className=" text-base md:text-lg font-bold">{job.title}</div>
                                    <div className="text-gray-300 font-light text-sm">{job.duration}</div>
                                </div>
                                <div className="text-sm text-ubt-gedit-orange mt-0.5">{job.company}</div>
                                <ul className=" tracking-normal leading-tight text-sm font-light ml-4 mt-1">
                                    {
                                        job.points.map((point, pIndex) => {
                                            return <li key={pIndex} className="list-disc mt-1 text-gray-100">{point}</li>;
                                        })
                                    }
                                </ul>
                            </div>
                        </div>
                    )
                })
            }
        </>
    )
}

function Projects() {
    const project_list = [
        {
            name: "Marketing Integration Platform (mieMarketing)",
            date: "2026",
            company: true,
            description: [
                "Scalable FastAPI platform integrating third-party marketing APIs — Facebook (pages, lead forms, ad leads), Gmail, Google Calendar, Google Ads, and HubSpot CRM.",
                "OAuth-based authentication with multi-account support per platform, automated lead data collection and storage, and Redis caching for access tokens.",
                "Async REST API with SQLAlchemy models, Alembic migrations on PostgreSQL, and Dockerized deployment."
            ],
            domains: ["python", "fastapi", "marketing", "hubspot", "google-ads", "redis", "automation"]
        },
        {
            name: "UK Course Data Scraping Platform",
            date: "2026",
            company: true,
            description: [
                "Python scraping workspace with 80+ scrapers that collected 27,000+ courses from 78 UK universities and 1,800+ pathway programmes across 8 providers.",
                "Normalizes every course into a consistent 17-field schema (fees, entry requirements, IELTS, UCAS codes, deadlines), exports JSON/CSV, and bulk-upserts into PostgreSQL with URL-based deduplication.",
                "Uses Playwright for JS-heavy sites and async curl_cffi/aiohttp with BeautifulSoup, sitemap and search-API discovery, plus JSON-LD parsing for hydrated React pages."
            ],
            domains: ["python", "scraping", "playwright", "postgresql", "automation"]
        },
        {
            name: "Trade Copy Platform",
            date: "2026",
            link: "https://github.com/siamkarim/trade-copy-back",
            description: [
                "SaaS trade copier for MetaTrader 4/5 — a FastAPI backend that relays trade signals from a master terminal to slave terminals in real time, plus a web dashboard API.",
                "Master and Slave Expert Advisors (MQL4/MQL5) authenticate with per-account tokens, so broker passwords never reach the server.",
                "Built with Python 3.11, async SQLAlchemy with Alembic, PostgreSQL, Redis, JWT auth, and Docker Compose."
            ],
            domains: ["python", "fastapi", "postgresql", "redis", "trading", "docker"]
        },
        {
            name: "Codebase Research Agent",
            date: "2026",
            link: "https://github.com/siamkarim/Codebase-Research-Agent",
            description: [
                "AI agent behind a Django REST API that answers technical questions about any GitHub repository.",
                "The agent clones the repo, explores it with tool calling (file listing, code search, file reading), stores structured findings in PostgreSQL, and returns answers with file and line references."
            ],
            domains: ["python", "django", "ai", "postgresql"]
        },
        {
            name: "Jersey Number Recognition",
            date: "2026",
            link: "https://github.com/siamkarim/jersey-number-recognition",
            description: [
                "CNN-GRU deep learning model that recognizes jersey numbers (00–99) from temporal sequences of player bounding-box images.",
                "Digit-based prediction (tens and units separately) generalizes to numbers never seen during training."
            ],
            domains: ["python", "ai", "deep-learning"]
        },
        {
            name: "ERP & CRM Platform",
            date: "2025",
            company: true,
            description: [
                "Built a scalable ERP and CRM backend with Python, Django, and PostgreSQL.",
                "Implemented RBAC, reporting APIs, workflow automation, and business process modules."
            ],
            domains: ["python", "django", "postgresql", "erp", "crm"]
        },
        {
            name: "Student Management System",
            date: "2025",
            company: true,
            description: [
                "Developed backend architecture and REST APIs using FastAPI and PostgreSQL.",
                "Delivered admissions, attendance, CRM, and reporting APIs for education operations."
            ],
            domains: ["python", "fastapi", "postgresql", "api"]
        },
        {
            name: "Facebook Leads Integration",
            date: "2025",
            link: "https://github.com/siamkarim/facebook-leads-fastpi",
            description: [
                "FastAPI backend integrating the Facebook Marketing API to capture and process ad leads automatically.",
                "Powers campaign automation with clean, filterable lead APIs."
            ],
            domains: ["python", "fastapi", "api", "automation"]
        },
        {
            name: "MQL to NinjaTrader Trade Copier",
            date: "2024",
            link: "https://github.com/siamkarim/mql-to-ninja-trade",
            description: [
                "Trade copier that replicates orders from MetaTrader (MQL) to the NinjaTrader platform.",
                "Automates cross-platform trade execution and synchronization for trading workflows."
            ],
            domains: ["trading", "automation"]
        },
        {
            name: "Vehicle Allocation System",
            date: "2024",
            link: "https://github.com/siamkarim/vehicle_allocation",
            description: [
                "FastAPI application for allocating vehicles to employees, with allocation history filterable by employee, vehicle, and date range.",
                "MongoDB storage with a fully Dockerized deployment."
            ],
            domains: ["python", "fastapi", "mongodb", "docker"]
        },
        {
            name: "TechForing Client Portal",
            date: "2024",
            company: true,
            description: [
                "Created a Django-based client portal with ticketing, notifications, and service workflows.",
                "Integrated RabbitMQ and Celery for asynchronous processing."
            ],
            domains: ["python", "django", "rabbitmq", "celery"]
        },
        {
            name: "Content Management System",
            date: "2024",
            company: true,
            description: [
                "Built a Django CMS with blog workflow, scheduling, and social publishing features.",
                "Managed MySQL data models and CMS automation."
            ],
            domains: ["python", "django", "mysql", "cms"]
        },
        {
            name: "Age & Gender Detection",
            date: "2021",
            link: "https://github.com/siamkarim/Age_and_Gender_Detection",
            description: [
                "Computer vision model that detects faces and predicts age and gender from images.",
                "Built with Python deep learning tooling in Jupyter notebooks."
            ],
            domains: ["python", "ai", "opencv"]
        }
    ];

    const tag_colors = {
        "python": "green-200",
        "django": "green-600",
        "fastapi": "teal-400",
        "postgresql": "blue-600",
        "mysql": "blue-500",
        "rabbitmq": "orange-500",
        "celery": "emerald-500",
        "erp": "indigo-400",
        "crm": "purple-500",
        "cms": "yellow-500",
        "api": "gray-400",
        "ai": "pink-400",
        "deep-learning": "purple-400",
        "trading": "yellow-400",
        "automation": "orange-400",
        "mongodb": "green-500",
        "docker": "sky-400",
        "opencv": "red-400",
        "redis": "red-500",
        "marketing": "rose-400",
        "hubspot": "orange-600",
        "google-ads": "blue-400",
        "scraping": "cyan-400",
        "playwright": "violet-400"
    }

    return (
        <>
            <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
                Projects
                <div className="absolute pt-px bg-white mt-px top-full w-full">
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
                    <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
                </div>
            </div>
            <iframe src="https://ghbtns.com/github-btn.html?user=siamkarim&repo=protfolio2&type=star&count=true" title="Star siamkarim/protfolio2" className='my-4 w-5/6 md:w-3/4' ></iframe>

            {
                project_list.map((project, index) => {
                    const projectName = project.link ? project.link.split('/').pop() : null;
                    const card = (
                        <div className={"w-full py-1 px-2 my-2 border border-gray-50 border-opacity-10 rounded hover:bg-gray-50 hover:bg-opacity-5" + (project.link ? " cursor-pointer" : "")}>
                            <div className="flex flex-wrap justify-between items-center">
                                <div className='flex justify-center items-center'>
                                    <div className=" text-base md:text-lg mr-2">{project.name.toLowerCase()}</div>
                                    {
                                        project.link ?
                                            <iframe src={`https://ghbtns.com/github-btn.html?user=siamkarim&repo=${projectName}&type=star&count=true`} frameBorder="0" scrolling="0" width="150" height="20" title={project.name.toLowerCase() + "-star"}></iframe>
                                            : null
                                    }
                                    {
                                        project.company ?
                                            <span className="px-1.5 py-0.5 text-xs border border-gray-400 text-gray-300 rounded-full">Company Project</span>
                                            : null
                                    }
                                </div>
                                <div className="text-gray-300 font-light text-sm">{project.date}</div>
                            </div>
                            <ul className=" tracking-normal leading-tight text-sm font-light ml-4 mt-1">
                                {
                                    project.description.map((desc, index) => {
                                        return <li key={index} className="list-disc mt-1 text-gray-100">{desc}</li>;
                                    })
                                }
                            </ul>
                            <div className="flex flex-wrap items-start justify-start text-xs py-2">
                                {
                                    (project.domains ?
                                        project.domains.map((domain, index) => {
                                            return <span key={index} className={`px-1.5 py-0.5 w-max border border-${tag_colors[domain]} text-${tag_colors[domain]} m-1 rounded-full`}>{domain}</span>
                                        })

                                        : null)
                                }
                            </div>
                        </div>
                    );
                    return (
                        project.link ?
                            <a key={index} href={project.link} target="_blank" rel="noreferrer" className="flex w-full flex-col px-4">{card}</a>
                            : <div key={index} className="flex w-full flex-col px-4">{card}</div>
                    )
                })
            }
        </>
    )
}
function Resume() {
    return (
        <iframe className="h-full w-full" src="./files/Saium-Hossain-Resume.pdf" title="Saium Hossain resume" frameBorder="0"></iframe>
    )
}