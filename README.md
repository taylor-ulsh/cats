# Pet at Your Own Risk
> a cat petting game where the cat bites back  
> play it at [ulsh.dk/cats](https://ulsh.dk/cats/)

[![Screenshot of Tsuki biting the player's hand](assets/readme-screenshot.png)](https://ulsh.dk/cats/)

## Introduction

I got the idea from [this pet-the-cat game](https://pet-the-cat.pages.dev/). I thought it was cool and I liked it, but it felt unrealistic, because real cats don't let you keep petting them forever. They get bitey! So I wanted to build my own version where the cat has a temper.

The idea and the design are mine, and I decided every change along the way, but the code was built using [Claude Code](https://claude.com/claude-code).

## How to play

Wake the cat and pet it by moving your mouse or finger over it. Stroke from head to tail, and watch for the warning signs: when the tail starts twitching or the ears go back, pull your hand away before the cat bites. See how long a petting streak you can keep going.

## Features

* 15 cats, each with their own name and coat, and a new temperament every time you meet them
* 8 of the cats are real: Tsuki, Bella, Bella Rosa, Hobbes, Sugar, Boots, Waffle and Toby are drawn from photos of real cats!
* every cat has its own patience, so the grumpiness meter, its tail and its ears are the only way to know when it has had enough
* the cats have opinions: petting against the fur, touching the tail or going for the belly can all make things worse, and some cats bite for no reason at all
* "New cat" shuffles the cats like a deck of cards, so you meet all of them before any cat comes back
* a royal portrait of the current cat hangs on the wall
* a day room and a night room that follow the time on your clock
* sound, made in the browser with the Web Audio API, and the cat falls asleep if you leave it alone for a few minutes
* your best streak and sound setting are remembered in your own browser (using the LocalStorage API)
* Danish and English, following the language you chose on [ulsh.dk](https://ulsh.dk)
* works on phones and computers
* plain HTML, CSS and JavaScript, with no framework

## Status

Playable and finished for now, though I might still add things. It's one of the projects on my website, [ulsh.dk](https://ulsh.dk/projects/).
