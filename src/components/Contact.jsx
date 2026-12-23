
import React from 'react'
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowUpRight
} from 'lucide-react'

export default function Contact({ contact }) {
  return (
    <section id="contact" className="contact-section">
      <div className="page-width contact-inner">

        <span className="eyebrow">GET IN TOUCH</span>

        <h2>
          Let's build something <em>meaningful.</em>
        </h2>

        <p>
          Open to Data Science, Machine Learning and
          Credit Risk Analytics opportunities.
          Let's connect!
        </p>

        <div className="contact-links">

          <a href={`mailto:${contact.email}`}>
            <Mail />
            <span>
              Email
              <small>{contact.email}</small>
            </span>
            <ArrowUpRight />
          </a>

          <a href="tel:+919347147764">
            <Phone />
            <span>
              Mobile Number
              <small>+91 9347147764</small>
            </span>
            <ArrowUpRight />
          </a>

          <a
            href="https://www.linkedin.com/in/srihari-datas-scientist/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin />
            <span>
              LinkedIn
              <small>Connect with me</small>
            </span>
            <ArrowUpRight />
          </a>

          <a
            href="https://github.com/Lingisetty47764"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
            <span>
              GitHub
              <small>Explore my projects</small>
            </span>
            <ArrowUpRight />
          </a>

        </div>
      </div>
    </section>
  )
}
