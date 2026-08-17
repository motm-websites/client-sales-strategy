import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Tag, ChevronRight, Target, TrendingUp, Users, BarChart2, Zap } from 'lucide-react';
import { posts } from '../data/posts';
import { images } from '../data/images';
import CTABanner from '../components/CTABanner';

function InsightCoverPanel({ post }) {
  if (images.insightDefaultCover) {
    return (
      <img
        src={images.insightDefaultCover}
        alt={post.title}
        loading="lazy"
        className="w-full h-72 md:h-96 object-cover rounded-2xl"
      />
    );
  }
  const Icon = post.icon || TrendingUp;
  return (
    <div className="w-full h-72 md:h-96 rounded-2xl border border-[#cd3e2d]/20 bg-[#111111] flex flex-col items-center justify-center gap-4">
      <Icon className="h-16 w-16 text-[#cd3e2d]" />
      <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-medium font-mono">
        {post.category}
      </span>
    </div>
  );
}

function generateArticleBody(post) {
  const slug = post.slug;

  if (slug === 'why-industrial-companies-lose-deals-without-follow-up-systems') {
    return {
      lead: 'Most manufacturing and engineering companies have a real product advantage. The deals they lose are rarely lost on product quality. They are lost in the silence between meetings, the unanswered emails, and the follow-ups that never happened.',
      sections: [
        {
          heading: 'The Follow-Up Gap in Industrial B2B',
          body: `Industrial sales cycles are long. A capital equipment deal can take six to eighteen months from first contact to purchase order. In that window, your prospect is attending trade shows, fielding calls from competitors, and navigating internal budget cycles. If your team is not consistently present in that window, your competitor is.

The follow-up gap is not a character flaw in your sales team. It is a systems problem. Most industrial companies run their follow-ups from memory, calendar reminders, or an informal "I'll check in next week" habit. That works when you have five active prospects. It fails completely when you have fifty.`,
        },
        {
          heading: 'Why Industrial Deals Stall After the First Meeting',
          body: `The first meeting is the easy part. A strong product demonstration, a credible engineering conversation, and a tentative interest signal from the prospect. Then the deal enters the grey zone.

The prospect goes back to their facility. They have three urgent production issues, a supplier audit, and a board presentation. Your deal is real to them, but not urgent. Without structured follow-up from your side, momentum drains away. The next time they think about your solution, they may already be three meetings deep with someone else who stayed in touch.`,
          bullets: [
            'Internal priorities always compete with purchase decisions',
            'Multiple stakeholders create coordination delays',
            'Budget approval cycles require sustained engagement across quarters',
            'Decision committees need consistent nurturing at every level',
          ],
        },
        {
          heading: 'What a Structured Follow-Up System Actually Looks Like',
          body: `A structured follow-up system in industrial B2B is not aggressive calling or spam email sequences. It is a documented, accountable process where every prospect has a defined next action, a responsible owner, and a scheduled date. Nothing is left to memory or motivation.

For MOTM clients, this system typically includes a CRM-backed pipeline with stage definitions, follow-up cadences calibrated to the deal stage and prospect behavior, and escalation triggers when a deal goes cold beyond a threshold. The team knows exactly who to contact, when, and with what message.`,
        },
        {
          heading: 'The Compounding Cost of Inconsistent Follow-Up',
          body: `Lost deals are only the visible cost. The invisible cost is market positioning. When your prospects experience inconsistent follow-up, they form a perception: your company is disorganized, or not hungry for their business, or both. In industrial markets where reputation travels fast through procurement networks, this perception compounds over time.

Consistent, professional follow-up signals something more valuable than persistence. It signals that your company operates with discipline, and discipline in your sales process implies discipline in your delivery, quality systems, and after-sales support. Buyers in industrial markets buy the organization as much as the product.`,
        },
        {
          heading: 'Building Follow-Up Discipline Across a Sales Team',
          body: `Individual discipline is fragile. When a senior salesperson leaves, their entire follow-up system walks out with them. Building follow-up discipline at the team level requires processes that do not depend on any individual's habits.

This means standardized CRM usage with mandatory field updates, weekly pipeline reviews where every stalled deal is examined, and clear ownership rules that prevent prospects from falling between team members. It means making the invisible work of follow-up visible and accountable.`,
          bullets: [
            'Define follow-up stages and maximum gap thresholds per stage',
            'Make CRM updates a non-negotiable before any deal advances',
            'Review cold deals weekly rather than quarterly',
            'Assign a single owner to every live opportunity',
          ],
        },
        {
          heading: 'How ABM Changes the Follow-Up Dynamic',
          body: `Account-Based Marketing adds a structural advantage to follow-up. When your team is focused on a defined list of high-value accounts rather than a broad spray of leads, follow-up becomes more coherent. You are not following up with a contact in isolation. You are maintaining a relationship with a company across multiple touchpoints, departments, and timelines.

MOTM's ABM approach builds account maps that identify every relevant stakeholder in a target company. Follow-up is distributed intelligently across those relationships, so a single point of silence does not kill the entire opportunity.`,
        },
        {
          heading: 'Turning Follow-Up Data Into Pipeline Intelligence',
          body: `The most valuable output of a disciplined follow-up system is not the deals it saves. It is the data it generates. When every follow-up action is logged, you can see which stages produce the most stalls, which prospect profiles go cold fastest, and which outreach formats produce the most re-engagement.

That data allows continuous improvement. Your follow-up system in month twelve should be materially better than your follow-up system in month one, because real outcomes have shaped every decision in between.`,
        },
        {
          heading: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'How many follow-up attempts should we make before marking a prospect cold?',
              a: 'This depends on deal size and prospect profile, but for most industrial B2B opportunities a structured cadence of six to eight touchpoints across multiple channels over thirty to sixty days is a reasonable threshold before a formal re-engagement decision.',
            },
            {
              q: 'Should follow-up vary by deal stage?',
              a: 'Yes, significantly. Early-stage prospects need educational and trust-building follow-up. Late-stage prospects need commercial clarity and decision support. Using the same follow-up message at every stage is one of the most common mistakes in industrial sales.',
            },
            {
              q: 'Can WhatsApp and LinkedIn be part of a professional follow-up system?',
              a: 'Absolutely. In Indian industrial markets especially, WhatsApp is a preferred channel for many procurement and engineering contacts. LinkedIn is effective for re-engagement and for reaching decision-makers who do not answer cold calls. A coordinated multi-channel approach consistently outperforms single-channel follow-up.',
            },
            {
              q: 'What is the role of the CRM in follow-up discipline?',
              a: 'The CRM is the backbone. Without it, follow-up lives in individuals heads and dies when those individuals get busy or leave. The CRM makes every follow-up obligation visible, assigned, and scheduled regardless of team changes.',
            },
          ],
        },
      ],
    };
  }

  if (slug === 'abm-for-manufacturing-targeting-accounts-that-actually-buy') {
    return {
      lead: 'Account-Based Marketing is not a new concept. But in industrial and engineering sectors, where buying committees are large and sales cycles are long, ABM is less a marketing tactic and more the only rational approach to growth.',
      sections: [
        {
          heading: 'Why Broad Outreach Fails Industrial Sellers',
          body: `Manufacturing and engineering companies often try to grow by reaching more people. More cold calls, more email blasts, more trade show leads. The problem is not volume. The problem is fit. In industrial B2B, the universe of companies that can actually buy your product, at your price point, for the application you serve, is far smaller than it appears. Spraying outreach across that universe generates noise, not pipeline.

ABM inverts the logic. Instead of reaching wide and filtering later, you identify the accounts that matter most and invest deeply in winning them. The effort is concentrated. The results are proportional.`,
        },
        {
          heading: 'Building Your Ideal Account Profile',
          body: `The first discipline of ABM is precision in account selection. For a precision component manufacturer, the ideal account list might be automotive OEMs with specific tolerancing requirements, not all automotive companies. For an automation supplier, it might be brownfield factories undergoing capacity expansion, not all factories.

Building this profile requires combining firmographic data (industry, size, geography, revenue) with operational signals (expansion announcements, new facility investments, technology upgrade programs) and your own historical win data. The accounts you have won before tell you more about who you can win again than any market survey.`,
          bullets: [
            'Analyze your top ten existing clients for common firmographic patterns',
            'Identify the operational trigger that preceded each purchase',
            'Map the geography and industry concentration of your wins',
            'Define the minimum viable account size for your economics to work',
          ],
        },
        {
          heading: 'Mapping the Buying Committee in Industrial Companies',
          body: `Industrial purchases are rarely made by one person. A capital equipment decision typically involves the production or engineering head who defines the technical requirement, the purchase department that manages vendor selection and commercial negotiation, the finance team that approves the budget, and often a plant head or director who signs off on strategic suppliers.

ABM requires mapping this committee for each target account and building relationships at multiple levels simultaneously. The technical champion needs to understand your product capability. The commercial contact needs to trust your pricing and delivery. The senior approver needs confidence in your company as a long-term partner.`,
        },
        {
          heading: 'Personalizing Outreach at the Account Level',
          body: `The power of ABM is in the personalization. When you know the specific company, its products, its likely challenges, and the names of its relevant contacts, your outreach can be specific in ways that generic lead generation cannot.

A message to a production manager at a specific auto ancillary company that references their product category, the tolerancing challenges common in their segment, and a relevant outcome you have delivered for a comparable client is categorically different from a broadcast email about your machining capabilities. Specificity creates relevance. Relevance creates engagement.`,
        },
        {
          heading: 'Multi-Channel Execution in ABM',
          body: `ABM is not a single-channel program. Reaching a target account requires presence across the channels where its decision-makers are active. For Indian industrial companies, this typically means a combination of direct calling to mobile and office numbers, email with account-specific content, LinkedIn connection and messaging for senior contacts, WhatsApp for relationship-stage conversations, and in-person visits for high-value accounts where the deal size justifies the investment.

The coordination of these channels matters as much as the channels themselves. A contact who receives a LinkedIn message, sees a relevant email, and then gets a well-timed call from someone they recognize forms a very different impression than one who receives three uncoordinated cold touches from the same company.`,
          bullets: [
            'LinkedIn for senior engineering and management contacts',
            'Email for technical content and formal follow-up',
            'WhatsApp for relationship-stage nurturing and quick responses',
            'Calling for direct qualification and meeting scheduling',
            'Direct visits for priority accounts and late-stage deals',
          ],
        },
        {
          heading: 'Measuring ABM Performance in Industrial B2B',
          body: `ABM metrics are different from traditional lead generation metrics. Volume of leads is the wrong measure. The right measures are account penetration rate, stakeholder engagement depth, pipeline value within target accounts, and win rate against the named account list.

A smaller number of deeply engaged target accounts is always more valuable than a large volume of loosely interested leads. Measuring accordingly keeps the team focused on what ABM is actually designed to produce: meaningful pipeline in accounts that can actually buy.`,
        },
        {
          heading: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'How many accounts should be in an ABM target list?',
              a: 'For most industrial B2B sellers, a Tier 1 list of twenty to fifty high-priority accounts and a Tier 2 list of fifty to one hundred secondary accounts is a practical starting point. The exact number depends on average deal size and sales team capacity.',
            },
            {
              q: 'Can ABM work for companies with smaller sales teams?',
              a: 'Yes. ABM is particularly well suited to smaller teams because it concentrates limited time and resources on the highest-value opportunities rather than spreading thin across a broad market. A two-person team running focused ABM will typically outperform a five-person team doing generic outreach.',
            },
            {
              q: 'How long before ABM produces results in industrial sales?',
              a: 'Given typical industrial sales cycles of six to eighteen months, meaningful pipeline results from ABM usually appear within three to six months of consistent execution. Early indicators such as meeting rates and engagement signals appear sooner.',
            },
            {
              q: 'What is the biggest mistake companies make when implementing ABM?',
              a: 'Selecting too many accounts and then under-investing in each one. ABM works through depth, not breadth. If your team cannot maintain meaningful engagement with every account on the list, the list is too long.',
            },
          ],
        },
      ],
    };
  }

  // Third post fallback
  return {
    lead: 'Engineering and manufacturing companies are built on technical excellence. But technical excellence alone does not produce predictable revenue. The companies that grow consistently are the ones that treat sales as a system, not a personality.',
    sections: [
      {
        heading: 'Why Engineering Companies Struggle With Sales',
        body: `The founders and leadership of most engineering companies are technically trained. They understand tolerances, material specifications, process parameters, and quality systems. What they often did not train for is structured sales. Early growth came from referrals, relationships, and reputation, all of which are real but all of which are passive and unpredictable.

As the company grows, the referral engine slows relative to growth targets. New markets need to be entered. New customers need to be found without a warm introduction. And the company has no systematic way to do it.`,
      },
      {
        heading: 'The Difference Between Sales Activity and a Sales System',
        body: `Sales activity is easy to see. Calls made, emails sent, meetings attended. Sales systems are harder to see and far more valuable. A sales system defines who you target and why, how you reach them, what you say at each stage, how you follow up, how you measure, and how you improve.

Without a system, sales activity is expensive and unpredictable. With a system, sales activity compounds. Every month of execution builds on the last because the learning is captured, the process is defined, and the results are measurable.`,
        bullets: [
          'Defined Ideal Customer Profile with qualifying criteria',
          'Documented outreach sequences with channel and timing logic',
          'CRM-backed pipeline with stage definitions and owner accountability',
          'Weekly review process with stall identification and escalation',
          'Monthly analysis of conversion rates by stage and segment',
        ],
      },
      {
        heading: 'Strategy Before Execution: The Most Skipped Step',
        body: `The most common mistake engineering companies make when trying to grow sales is jumping directly to execution. More calls, more emails, more visits. But execution without strategy is just expensive activity. If you are calling the wrong companies, or calling the right companies with the wrong message, or calling the right companies at the wrong time in their procurement cycle, volume will not save you.

Strategy means answering fundamental questions before you execute. Which industries are the best fit for your product capability and margins. Which company profiles are most likely to buy and most likely to pay. Which decision-makers matter and how they are best reached. What your competitive differentiation is and how to communicate it credibly.`,
      },
      {
        heading: 'Building Market Visibility for Industrial Companies',
        body: `In industrial B2B, visibility matters more than most engineering leaders realize. When a procurement manager or plant engineer is evaluating suppliers, they form a shortlist based on awareness. Companies they have heard of, seen at events, read content from, or been referred to by peers make the shortlist. Companies with no visibility do not, regardless of product quality.

Building industrial market visibility does not require advertising budgets. It requires consistent presence in the right channels: LinkedIn content that demonstrates technical credibility, case study documentation that tells real outcome stories, presence at relevant trade events, and structured outreach that puts your name in front of the right people repeatedly over time.`,
      },
      {
        heading: 'Omnichannel Outreach: Why One Channel Is Never Enough',
        body: `Industrial decision-makers are not uniformly reachable through any single channel. A plant head may be active on LinkedIn but never answer cold calls. A purchase manager may respond to WhatsApp but ignore LinkedIn entirely. A technical director may prefer email with detailed technical content.

A coordinated omnichannel approach ensures that your outreach meets each contact where they are, with content appropriate to that channel and stage of the relationship. This requires more coordination than single-channel outreach but produces materially better engagement rates and faster relationship development.`,
        bullets: [
          'LinkedIn for senior and technical stakeholder engagement',
          'Email for formal proposals and technical documentation',
          'Calling for qualification and meeting scheduling',
          'WhatsApp for rapid response and relationship nurturing',
          'Direct visits for priority accounts and final-stage deals',
        ],
      },
      {
        heading: 'Measuring What Matters in Industrial Sales',
        body: `Industrial sales teams often measure the wrong things. Call volume, email open rates, and lead counts feel productive but tell you little about whether you are building a real pipeline. The metrics that matter are qualified opportunity count, pipeline value by stage, conversion rate between stages, average sales cycle length by product and segment, and win rate against specific competitor types.

Tracking these metrics consistently over time creates a growth intelligence system. You can see which segments convert fastest, which outreach approaches produce the best quality opportunities, and where your process is leaking deals that should be won.`,
      },
      {
        heading: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How long does it take to build a predictable sales pipeline from scratch?',
            a: 'For most industrial B2B companies starting from a referral-dependent baseline, three to six months of structured execution produces early pipeline visibility. A genuinely predictable pipeline with consistent qualified inflow typically takes nine to twelve months of disciplined system operation.',
          },
          {
            q: 'Should engineering companies hire a sales team or work with a growth partner?',
            a: 'This depends on the company stage and resource profile. An embedded growth partner like MOTM can deploy a full system faster than building an internal team from scratch, and brings domain expertise in industrial selling that is difficult to hire for. Internal teams are better suited once the system is proven and scaling.',
          },
          {
            q: 'What role does content play in industrial B2B sales?',
            a: 'Content primarily serves visibility and credibility. Technical case studies, process explainers, and application-specific content demonstrate expertise to prospects who are evaluating you before any contact. Content alone rarely generates leads in industrial markets, but it significantly improves conversion when combined with direct outreach.',
          },
          {
            q: 'How important is CRM adoption for a small sales team?',
            a: 'Critical, regardless of team size. A two-person sales team without CRM discipline will lose deals to follow-up gaps and have no visibility into their own pipeline health. CRM is not overhead for small teams. It is the system that makes a small team competitive with a larger one.',
          },
        ],
      },
    ],
  };
}

export default function InsightsPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6 text-center">
        <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-mono mb-4">404</span>
        <h1 className="font-display font-bold text-4xl text-white mb-4">Post Not Found</h1>
        <p className="text-[#999999] mb-8 max-w-md">
          The article you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-[#cd3e2d] hover:text-white transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Insights
        </Link>
      </div>
    );
  }

  const article = generateArticleBody(post);
  const Icon = post.icon || TrendingUp;
  const relatedPosts = posts.filter((p) => p.slug !== slug).slice(0, 2);

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Back link */}
      <div className="max-w-[860px] mx-auto px-6 pt-32 pb-8">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-[#999999] hover:text-[#cd3e2d] transition-colors text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Insights
        </Link>
      </div>

      {/* Article header */}
      <article className="max-w-[860px] mx-auto px-6 pb-24">
        <motion.div {...fadeUp}>
          {/* Category badge */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#cd3e2d]/30 bg-[#cd3e2d]/10 text-[#cd3e2d] text-xs tracking-[0.15em] uppercase font-mono font-medium">
              <Tag className="h-3 w-3" />
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1
            className="font-display font-bold leading-[1.1] tracking-[-0.02em] text-white mb-6"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            {post.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-[#666666] mb-10 pb-10 border-b border-[#1e1e1e]">
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#444444]" />
              {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#444444]" />
              {post.readTime}
            </span>
          </div>

          {/* Cover image / icon panel */}
          <div className="mb-10">
            <InsightCoverPanel post={post} />
          </div>

          {/* Lead paragraph */}
          <p className="text-lg text-[#cccccc] leading-relaxed mb-12 max-w-[70ch]">
            {article.lead}
          </p>
        </motion.div>

        {/* Article body */}
        <div className="space-y-14">
          {article.sections.map((section, i) => {
            if (section.heading === 'Frequently Asked Questions') {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="border-t border-[#1e1e1e] pt-12">
                    <span className="text-xs tracking-[0.2em] uppercase text-[#cd3e2d] font-mono font-medium mb-4 block">
                      FAQ
                    </span>
                    <h2 className="font-display font-bold text-2xl text-white mb-8">
                      {section.heading}
                    </h2>
                    <div className="space-y-6">
                      {section.faqs.map((faq, fi) => (
                        <div
                          key={fi}
                          className="rounded-2xl border border-[#1e1e1e] bg-[#111111] p-6"
                        >
                          <h3 className="font-display font-semibold text-white mb-3 text-base">
                            {faq.q}
                          </h3>
                          <p className="text-[#999999] leading-relaxed text-sm">{faq.a}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="font-display font-bold text-xl md:text-2xl text-white mb-4">
                  {section.heading}
                </h2>
                {section.body && (
                  <div className="space-y-4">
                    {section.body.split('\n\n').map((para, pi) => (
                      <p key={pi} className="text-[#bbbbbb] leading-relaxed max-w-[70ch]">
                        {para.trim()}
                      </p>
                    ))}
                  </div>
                )}
                {section.bullets && (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-3 text-[#bbbbbb]">
                        <span className="mt-[5px] h-2 w-2 rounded-full bg-[#cd3e2d] flex-shrink-0" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="mt-20 mb-16 border-t border-[#1e1e1e]" />

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#666666] font-mono font-medium mb-6 block">
              Related Articles
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedPosts.map((rp, i) => {
                const RelatedIcon = rp.icon || TrendingUp;
                return (
                  <motion.div
                    key={rp.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    <Link
                      to={`/insights/${rp.slug}`}
                      className="group block rounded-2xl border border-[#1e1e1e] bg-[#111111] p-6 hover:border-[#cd3e2d]/30 transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="h-9 w-9 rounded-lg border border-[#cd3e2d]/20 bg-[#cd3e2d]/10 flex items-center justify-center flex-shrink-0">
                          <RelatedIcon className="h-4 w-4 text-[#cd3e2d]" />
                        </div>
                        <span className="text-xs tracking-[0.12em] uppercase text-[#cd3e2d] font-mono">
                          {rp.category}
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-white text-base leading-snug mb-3 group-hover:text-[#cd3e2d] transition-colors">
                        {rp.title}
                      </h3>
                      <p className="text-[#777777] text-sm leading-relaxed line-clamp-2 mb-4">
                        {rp.excerpt}
                      </p>
                      <div className="flex items-center gap-1 text-[#cd3e2d] text-xs font-medium">
                        Read article
                        <ChevronRight className="h-3 w-3" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </article>

      {/* CTA Banner */}
      <CTABanner />
    </div>
  );
}