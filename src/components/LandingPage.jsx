import { useEffect, useRef, useState } from 'react';
import '../shared/styled/LandingPage.css';
import { Link } from 'react-router-dom';
import { Headshot } from './Headshot';
import { usePageMeta } from '../shared/hooks/usePageMeta';

export const LandingPage = () =>  {
    usePageMeta({
        title: 'Software Developer, Game Dev & Musician',
        description: "Personal site of Justin Luce — software developer at Hotlines Inc, hobbyist game developer, and musician. Projects, music, web experiments, and more."
    });
    const [pHeight, setPheight] = useState(0);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);
    const [shouldAnimate, setShouldAnimate] = useState(
        JSON.parse(localStorage.getItem('shouldAnimate')) || {
            value: true,
            timestamp: new Date().getTime()
        }
    );
    const pRef = useRef(null);

    // Couldn't figure out how to update the height with CSS so whatever fml
    useEffect(() => { 
        [
            '/images/luceHeadshot.webp',
            '/images/github-mark-white.png',
            '/images/whiteCircle.png',
            '/images/blackCircle.png',
            '/images/georgeBehindPlant.jpg'
        ].forEach((src) => {
            const image = new Image();
            image.src = src;
        });

        const time = Date.now();
        const sevenDaysMS = 604800000;
        const hasExpired = time - shouldAnimate.timestamp >= sevenDaysMS;
        // If they've never visited the website, or if they haven't visited in 7 days,
        // play the landing page animation and reset the timer
        if (shouldAnimate.value || hasExpired) {
            const newState = { value: true, timestamp: time };
            setShouldAnimate(newState);
            localStorage.setItem('shouldAnimate', JSON.stringify({ ...newState, value: false }));
        } 
        const updateHeight = () => {
            if (pRef.current) {
                setPheight(pRef.current.clientHeight);
            }
        }

        const checkScreenSize = () => {
            setIsMobile(window.innerWidth <= 900);
        };

        updateHeight();
        checkScreenSize();

        window.addEventListener('resize', updateHeight);
        window.addEventListener('resize', checkScreenSize);

        return () => {
            window.removeEventListener('resize', updateHeight);
            window.removeEventListener('resize', checkScreenSize);
        }
    }, []);

    return (
        <>
            <div id="menu" className={shouldAnimate.value === true ? 'animate-landing-text' : ''}>
                <div id='top-header'>
                    <h1 className='pageTitle'>Justin Luce</h1>
                    {/* <ThemeIcon /> */}
                    <div id='logo-container'>
                        {/* <div id='resume-container'>
                            <a href='/images/LuceResume.pdf' target='_blank' rel='noopener noreferrer' className='bubble-hover' id='resume'>
                                <img
                                    id='resume-img'
                                    title="Justin Luce's Resume"
                                    alt="Justin Luce's Resume"
                                    src='/images/resume.svg'
                                    style={{ filter: 'invert(100%)' }}
                                />
                            </a>
                        </div> */}
                        <a href='https://github.com/justinluce' target='_blank' rel='noopener noreferrer' className='bubble-hover' id='github-logo'>
                            <img
                                title="Justin Luce's GitHub"
                                alt="Justin Luce's GitHub"
                                src="/images/github-mark-white.png"
                            />
                        </a>
                        <a href='https://www.linkedin.com/in/justinlucedev' target='_blank' rel='noopener noreferrer' className='bubble-hover' id='linkedin-logo'>
                            <img
                                title="Justin Luce's LinkedIn"
                                alt="Justin Luce's LinkedIn"
                                src="/images/linkedin-white.svg"
                            />
                        </a>
                        <a href='mailto:justinlucedev@gmail.com' className='bubble-hover' id='email-logo'>
                            <img
                                title="justinlucedev@gmail.com"
                                alt="Email justinlucedev@gmail.com"
                                src="/images/email-white.svg"
                            />
                        </a>
                    </div>
                </div>
                <div id='about-paragraph' ref={pRef}>
                    <Headshot />
                    <p>
                        Hello! I'm Justin Luce. I am currently a software developer for Hotlines Inc.
                        As a hobbyist game dev, I have created multiple video games using Unity, Godot, and Gamemaker Studio.
                        I primarily specialize in JavaScript/TypeScript, PHP, Python, and C#/.NET.
                    </p>
                    <p>
                        At Hotlines, I build software for the auto recycling industry. I was the primary developer
                        of <Link className='blueLink' to='/projects/autovalueai'>AutoValueAI</Link> in its first
                        year, a platform salvage yards have used to price 30,000+ auction vehicles before buying
                        them. I also built the company's <Link className='blueLink' to='/projects/fleet-monitor'>server
                        monitoring and security platform</Link> and <Link className='blueLink' to='/projects/partshotlines'>rebuilt
                        PartsHotlines.com</Link>, its decade-old parts marketplace.
                        Before that, I was the director of Midland University's Code Academy, where I designed
                        the full-stack curriculum and mentored over 30 students.
                    </p>
                    <p>
                        This is my website, where you can find a collection of things I've made.
                        This ranges from coding projects, to music, to web development 
                        (including this website!), and video game development. There is also <i>Cat</i>.&nbsp;
                        <strong>This site is perpetually a work-in-progress</strong>, 
                        as I'll continue creating new things over time.
                    </p>
                </div>
            </div>

            <Link 
                id="cat-link" 
                className="meta-link" 
                to='/cat' 
                style={isMobile ? { marginBottom: `-${pHeight / .95}px` } : {}}
            >
                <span>Cat</span>
            </Link>
        </>
    )
}
