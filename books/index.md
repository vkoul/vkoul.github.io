---
layout: page
title: Books
kicker: Reading notes
permalink: /books/
---

This is for books that leave behind an idea worth returning to. I’m keeping notes and summaries here rather than maintaining a static reading list.

{% assign books = site.summaries | sort: 'date' | reverse %}
{% for book in books %}
<article class="post-card">
  <div class="post-meta">{{ book.date | date: "%d %b %Y" }} · Reading note</div>
  <h2><a href="{{ book.url | relative_url }}">{{ book.title }}</a></h2>
  <p>{{ book.excerpt | strip_html | truncate: 180 }}</p>
  <a class="read-link" href="{{ book.url | relative_url }}">Read the notes <span aria-hidden="true">↗</span></a>
</article>
{% else %}
<p>Book notes will appear here as I write them.</p>
{% endfor %}
