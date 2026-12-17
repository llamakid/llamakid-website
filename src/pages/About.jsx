import React from 'react'
import { Link } from 'react-router-dom'
import { useHead } from '../lib/head'

export default function About() {
  useHead({
    title: 'About Nate Guy',
    description: 'How I went from touring with a band to building web and iOS apps, training clients at ScrollMotion and teaching kids to build websites.',
    path: '/about',
  })

  return (
    <main className="container story">
      <article>
        <header className="story-intro">
          <div>
            <p>About Nate Guy</p>
            <h1>My path into software started with <em>a guitar.</em></h1>
          </div>
          <img src="/assets/nateHeader.jpg" width="1000" height="1000" alt="Nate Guy sitting on a stool in a studio" />
        </header>

        <div className="story-copy">
          <p>I played guitar at church and spent some time touring and recording with a band. I loved art, too, so I went to Full Sail to study Digital Arts and Design. Along with graphic design, I got to try video production, audio production and web development.</p>
          <p>I still remember the first time I changed a line of HTML and saw the page change in my browser. I was hooked.</p>
          <p>My first job was as media director at my uncle’s church, mostly working on video and graphics. I spent a while as a designer after that, but I kept wanting to get back to the web. Then the iPhone App Store opened, and I became obsessed with building apps. I’ve been working on the web and iOS ever since.</p>

          <h2>On the other side of the screen</h2>
          <p>Some of my favorite years were at ScrollMotion. I got to build software for big brands, work with the pharma team and help our sales team show clients what the platform could do. I also got to travel, speak about the platform and teach people how to use it.</p>
          <p>I loved the people I worked with. And as someone who loves a good puzzle, I especially liked getting to see where people stumbled. What seemed obvious to me when I built something could be the very thing that tripped someone up. I wanted to figure out why, fix it and see if the next person had an easier time.</p>

          <h2>That App Store feeling</h2>
          <p>AI feels a bit like the Wild West right now, in a good way. It reminds me of those early days of the App Store. I can try out an idea much faster, and I could talk for hours about where it’s all headed.</p>
          <p>That part of me that loved teaching clients is still there, too. I built <a href="https://learnaiclearly.com">Clearly, AI</a> for people who don’t think of themselves as technical. A good place to start might be an email that’s hard to follow. What’s the sender asking for? How could you reply?</p>

          <h2>Teaching my kids to build</h2>
          <p>I still play music, and I’m a huge nerd about games, movies and tech. As a dad, I’d rather give my kids experiences than stuff. I love building things they can use, and I love teaching them to build their own. When my daughter came to a coding camp I taught, she loved learning to make websites and games. I think I know the feeling.</p>

          <h2>What I want to do next</h2>
          <p>I want to build products people use every day. I like sitting down with someone and asking them to walk me through the part of their job that’s a pain. Sometimes the best fix is getting two systems they already use to talk to each other. Sometimes we get to build something new.</p>
          <p>I want to own the code I ship, support the people who use it and keep making it easier to use. And I want to work with people I can learn from every day.</p>
          <p className="story-close">Basically, I want to build cool things with awesome people.</p>
          <footer>
            <a href="mailto:itsnateguy@gmail.com">Get in touch</a>
            <Link to="/#work">Explore my work →</Link>
          </footer>
        </div>
      </article>
    </main>
  )
}
