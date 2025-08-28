function page1Animation() {
    var tl = gsap.timeline()

    tl.from("nav h1, nav h4, nav button", {
        y: -40,
        duration: 0.8,
        delay: 1,
        opacity: 0,
        stagger: 0.15
    })
    tl.from(".center-part1 h1", {
        x: -200,
        opacity: 0,
        duration: 1
    })
    tl.from(".center-part1 p", {
        x: -100,
        opacity: 0,
        duration: 1
    })
    tl.from(".center-part1 button", {
        opacity: 0,
        duration: 0.4
    })
    tl.from(".center-part2 img", {
        opacity: 0,
        duration: 0.5,
        x: 200
    }, "-=1")
    tl.from(".section1bottom img", {
        opacity: 0,
        y: 30,
        stagger: 0.6
    })

}

page1Animation()

function page2Animation() {
    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".section2",
            scroller: "body",
            start: "top 50%",
            end: "top -50%",
            scrub: 2
        }
    })
    tl2.from(".services", {
        y: 30,
        opacity: 0
    })
    tl2.from(".elem.line1.left", {
        x: -300,
        opacity: 0,
        duration: 1
    }, "anim1")
    tl2.from(".elem.line1.right", {
        x: 300,
        opacity: 0,
        duration: 1
    }, "anim1")
    tl2.from(".elem.line2.left", {
        x: -300,
        opacity: 0,
        duration: 1
    }, "anim2")
    tl2.from(".elem.line2.right", {
        x: 300,
        opacity: 0,
        duration: 1
    }, 'anim2')
}
page2Animation()

gsap.registerPlugin(ScrollTrigger);

function page3Animation() {
  // Animate content
  gsap.from(".content", {
    scrollTrigger: {
      trigger: ".content",
      start: "top 80%",
      toggleActions: "play reverse play reverse",
      markers: false
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });

  // Animate case title
  gsap.from(".case", {
    scrollTrigger: {
      trigger: ".case",
      start: "top 80%",
      toggleActions: "play reverse play reverse",
      markers: false
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.2)"
  });

  // Animate case items with smooth stagger
  gsap.from([".last1", ".last2", ".last3"], {
    scrollTrigger: {
      trigger: ".last1", // Trigger when the first item enters
      start: "top 80%",
      toggleActions: "play reverse play reverse",
      markers: false
    },
    x: 100,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
    stagger: 0.3  // Smooth stagger between last1, last2, last3
  });
}

document.addEventListener("DOMContentLoaded", page3Animation);


