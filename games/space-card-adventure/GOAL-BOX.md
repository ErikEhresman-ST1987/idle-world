# Goal Box — Competitive Space Adventure CCG

**Version 1.0 · Direction approved December 17, 2026**  
Space Card Adventure is a working name. This document establishes the game's direction. Implementation requires separate approval.

## Purpose

Build an original science fiction collectible card game where the player defeats a computer rival by completing missions and earning victory points. The pleasure comes from building a deck, seeing how it performs against another player’s strategy, and finding new possibilities in the cards earned through victories.

## What a match should feel like

The player opens their collection, chooses a strategy and builds a deck. During the match, they draw cards, assemble ships, personnel and equipment, and decide which missions to pursue. The rival is pursuing its own victory and can put obstacles in the player’s way. Both sides can influence the race.

For example, the player might have the crew to finish a modest mission now. Committing that crew could delay a more valuable mission while the rival closes in on victory. The player should be able to see the tradeoff and understand afterward how their choice affected the result.

## Play and progression

1. Choose cards from a persistent personal collection and build a deck.
2. Draw and play cards against a computer opponent. Use card combinations to meet mission requirements, overcome challenges and disrupt the rival’s plans.
3. Complete missions and score points until a player meets the victory conditions.
4. Earn booster packs through victories. Open them, add the cards to the collection and decide what to change before the next match.

The first meaningful gameplay test is a small, complete match against one computer rival. Can the player recognize how a different deck choice or play could change the outcome? The full experience also needs the reward and collection loop.

## Scope and boundaries

- Start small. Leave room for new cards, missions and opponent strategies while keeping the rules easy to explain and bookkeeping light.
- Keep deck construction in the player’s hands. Strategic depth should come from card interactions, timing and the opponent’s decisions.
- Make mission accomplishment the path to victory. Avoid combat as the central mechanic or a requirement to destroy the opponent.
- Use the physical Star Trek CCG First Edition as a reference for mission-based competition. Develop an original setting, terminology, cards, artwork and rules. Discuss mechanics as general design ideas.
- Give the computer player utility-based decision-making under the same rules and information limits as the human player.
- Support touch-friendly, offline play on iPhone and iPad through a lightweight PWA in the Idle Games collection on GitHub Pages. Keep the collection and decks locally owned and independent of other games. Use original, lightweight, reusable graphics.
- Award packs through play. No monetization or real-time waiting requirements.

## Decisions for the Foundation and playtesting

Define how the player gets the initial collection, how decks are constructed, how cards enter and leave the hand, what a turn permits, and how costs, missions, obstacles and scoring interact. Also define pack rewards, card distribution and computer decision rules.

A 20-card deck and five-card opening hand are estimates only. Compare alternatives in the context of complete matches. Leave numerical balance open to playtesting.

The [initial balancing research](research/card-mechanics-balancing.md) records evidence and early hypotheses. This Goal Box supersedes conflicting assumptions in that document, including fixed decks and deferred player deck construction.

## Success test

**After a match, does the player want to open another pack, try a different combination of cards and play again?**
