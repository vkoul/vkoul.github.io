---
layout: page
title: "Blogs"
permalink: /blog/
---

Notes on economics, data science, and the ideas that connect them.

{% assign writings = site.posts | sort: 'date' | reverse %}
{% for item in writings %}
<article class="post-card">
  <div class="post-meta">{{ item.date | date: "%d %b %Y" }}{% if item.categories %} · {{ item.categories | join: ", " }}{% endif %}</div>
  <h2><a href="{{ item.url | relative_url }}">{{ item.title }}</a></h2>
  <p>{{ item.excerpt | strip_html | truncate: 180 }}</p>
  <a class="read-link" href="{{ item.url | relative_url }}">Read the note <span aria-hidden="true">↗</span></a>
</article>
{% else %}
<p>New writing will appear here as I publish it. In the meantime, you can browse my <a href="{{ '/books/' | relative_url }}">reading notes</a> or explore <a href="{{ '/learning/' | relative_url }}">learning resources</a>.</p>
{% endfor %}
