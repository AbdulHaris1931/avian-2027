-- ============================================================================
-- AVIAN 2027 — Demonstration Seed Data (Clearly marked with is_demo = true)
-- Do NOT treat demo events, timings, or placeholders as confirmed event data.
-- ============================================================================

INSERT INTO public.site_settings (key, value, description)
VALUES
  (
    'event_config',
    '{
      "event_name": "AVIAN 2027",
      "theme": "The Crimson Serpent Kingdom",
      "primary_tagline": "Born to Lead. Destined to Rule.",
      "secondary_tagline": "Strategize. Compete. Conquer.",
      "event_date": null,
      "registration_deadline": null,
      "venue_name": "Annai Vailankanni Arts and Science College",
      "venue_address": "Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007",
      "registration_open": true,
      "payment_mode": "free",
      "max_events_per_participant": 3,
      "brochure_url": null,
      "intro_video_url": null,
      "contact_email": null,
      "contact_phone": null,
      "map_url": "https://maps.google.com/?q=Annai+Vailankanni+Arts+and+Science+College+Thanjavur+613007",
      "prizes_confirmed": false,
      "prizes_summary": "Official trophies, rolling championship shield, merit medals, and verified digital certificates will be announced upon confirmation."
    }'::jsonb,
    'Centralized AVIAN 2027 event configuration'
  )
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.events (
  slug, roman_index, title, subtitle, category, short_description, full_description,
  accent_motif, participation_type, min_team_size, max_team_size, eligibility,
  fee_inr, max_capacity, schedule_slot, venue_hall, rules, rounds, judging_criteria, requirements,
  registration_open, is_demo, sort_order
)
VALUES
  (
    'the-crown-best-manager', 'I', 'The Crown', 'Best Manager', 'Executive Leadership',
    'An unforgiving gauntlet of crisis boardrooms, strategic negotiation, and executive presence to crown one supreme leader.',
    'The Crown tests composure under pressure, ethical judgment, financial acumen, and persuasive authority across progressive elimination rounds.',
    'crown', 'individual', 1, 1, 'UG & PG Students (All Disciplines)', 0, 60, 'SLOT-A', 'To Be Announced',
    '["Individual participation only.","Formal business attire is mandatory for all rounds.","Use of unauthorized AI tools or external assistance during live rounds leads to disqualification.","Judges decision is final and binding."]'::jsonb,
    '["Round 1: Strategic Aptitude & Case Screening","Round 2: Boardroom Crisis Simulation","Round 3: The Royal Stress Interview"]'::jsonb,
    '["Leadership Presence & Clarity (30%)","Strategic & Analytical Depth (30%)","Crisis Composure (25%)","Communication & Ethics (15%)"]'::jsonb,
    '["Valid College ID Card","Updated Resume (2 physical copies)","Formal Attire"]'::jsonb,
    TRUE, TRUE, 1
  ),
  (
    'corporate-clash-business-quiz', 'II', 'Corporate Clash', 'Business Quiz', 'Corporate Intelligence',
    'Rapid-fire mastery of global markets, corporate legacies, economic policy, brand lore, and modern business strategy.',
    'Teams battle through written preliminaries and high-stakes buzzer finals covering Indian and global business ecosystems.',
    'shield', 'team', 2, 2, 'UG & PG Students', 0, 50, 'SLOT-A', 'To Be Announced',
    '["Teams must consist of exactly 2 members from the same institution.","Electronic devices are strictly prohibited during quiz rounds.","Quizmaster ruling is final in all tie-breakers."]'::jsonb,
    '["Round 1: Written Preliminary Screening","Round 2: Audio-Visual & Brand Connect","Round 3: Rapid-Fire Championship Finals"]'::jsonb,
    '["Accuracy & Speed","Strategic Risk-Taking in Buzzer Rounds","Depth of Current Business Affairs"]'::jsonb,
    '["Valid College ID Card","Pen / Stationery for Prelims"]'::jsonb,
    TRUE, TRUE, 2
  ),
  (
    'market-mafia-marketing', 'III', 'Market Mafia', 'Marketing', 'Brand & Strategy',
    'Command market share, decode consumer psychology, and outmaneuver rival syndicates in live brand warfare.',
    'Participants craft go-to-market campaigns, defend pricing models, and launch high-impact positioning pitches under tight constraints.',
    'flame', 'team', 2, 4, 'UG & PG Students', 0, 45, 'SLOT-B', 'To Be Announced',
    '["Team size: 2 to 4 members from the same college.","Original campaign concepts only; plagiarism results in immediate disqualification.","Presentation time limits are strictly enforced."]'::jsonb,
    '["Round 1: Market Disruption Pitch","Round 2: Crisis Rebranding Challenge","Round 3: Boardroom Launch Finale"]'::jsonb,
    '["Consumer Insight & Positioning (30%)","Creative Execution (30%)","Commercial Viability (25%)","Pitch Delivery (15%)"]'::jsonb,
    '["Laptop with Presentation Software","Valid College ID Card"]'::jsonb,
    TRUE, TRUE, 3
  ),
  (
    'the-venture-business-plan', 'IV', 'The Venture', 'Business Plan', 'Entrepreneurship',
    'Forge a scalable enterprise from vision to financial forecast and defend it before a discerning investor council.',
    'Aspiring founders present viable startup blueprints backed by market validation, unit economics, and execution roadmaps.',
    'compass', 'team', 1, 3, 'UG & PG Students', 0, 40, 'SLOT-B', 'To Be Announced',
    '["Individual or team of up to 3 members.","Executive summary must be original work.","Financial projections must show realistic assumptions."]'::jsonb,
    '["Round 1: Executive Summary & Feasibility Review","Round 2: Investor Pitch & Q&A Defense"]'::jsonb,
    '["Problem-Solution Fit (25%)","Business Model & Unit Economics (30%)","Market Scalability (25%)","Q&A Defense (20%)"]'::jsonb,
    '["Pitch Deck (PDF/PPTX)","Valid College ID Card"]'::jsonb,
    TRUE, TRUE, 4
  ),
  (
    'talent-titan-hr', 'V', 'Talent Titan', 'HR Competition', 'Human Capital',
    'Navigate organizational politics, talent acquisition dilemmas, and high-stakes industrial relations with precision.',
    'Tests empathy, policy rigor, conflict resolution, and strategic workforce design in realistic corporate people scenarios.',
    'scale', 'team', 2, 2, 'UG & PG Students', 0, 45, 'SLOT-C', 'To Be Announced',
    '["Team of 2 members from the same institution.","Strict adherence to professional workplace conduct during roleplays."]'::jsonb,
    '["Round 1: Policy & People Analytics Quiz","Round 2: Conflict Mediation Roleplay","Round 3: CHRO Boardroom Defense"]'::jsonb,
    '["Labor & Policy Soundness (30%)","Negotiation & Empathy (30%)","Strategic Alignment (25%)","Clarity of Articulation (15%)"]'::jsonb,
    '["Valid College ID Card","Formal Attire"]'::jsonb,
    TRUE, TRUE, 5
  ),
  (
    'the-bull-run-finance', 'VI', 'The Bull Run', 'Finance Competition', 'Capital Markets',
    'Read balance sheets like battle maps, allocate capital under volatility, and deliver superior risk-adjusted returns.',
    'A disciplined test of valuation, corporate finance, portfolio construction, and real-time market reaction.',
    'coins', 'team', 2, 2, 'UG & PG Students', 0, 45, 'SLOT-C', 'To Be Announced',
    '["Team of 2 members.","Scientific calculators permitted; internet access restricted during closed rounds."]'::jsonb,
    '["Round 1: Financial Statement Forensics","Round 2: Mock Portfolio & Valuation Arena","Round 3: M&A Valuation Pitch"]'::jsonb,
    '["Quantitative Rigor (35%)","Risk Management (25%)","Valuation Logic (25%)","Executive Summary (15%)"]'::jsonb,
    '["Calculator","Laptop (optional for finals)","Valid College ID Card"]'::jsonb,
    TRUE, TRUE, 6
  ),
  (
    'brand-wars-ad-zap', 'VII', 'Brand Wars', 'Ad Zap', 'Creative Advertising',
    'Turn unconventional briefs into unforgettable theatrical commercials in minutes with razor-sharp wit and persuasion.',
    'High-energy on-the-spot brand communication where spontaneity, storytelling, and memorable taglines win the room.',
    'sparkles', 'team', 3, 5, 'UG & PG Students', 0, 40, 'SLOT-D', 'To Be Announced',
    '["Team of 3 to 5 members.","Content must remain respectful and appropriate for an academic auditorium.","Preparation and stage time limits are strictly enforced."]'::jsonb,
    '["Round 1: Rapid Concept Brief","Round 2: Live Stage Commercial Performance"]'::jsonb,
    '["Originality & Humor (30%)","Brand Recall & Tagline (30%)","Stage Presence & Teamwork (25%)","Time Discipline (15%)"]'::jsonb,
    '["Valid College ID Card","Minimal Safe Props (Optional)"]'::jsonb,
    TRUE, TRUE, 7
  ),
  (
    'corporate-lens-photography', 'VIII', 'Corporate Lens', 'Photography', 'Visual Storytelling',
    'Capture leadership, architecture, ambition, and human intensity through a disciplined editorial frame.',
    'On-campus visual storytelling competition judged on composition, narrative restraint, lighting, and authenticity.',
    'aperture', 'individual', 1, 1, 'UG & PG Students', 0, 50, 'SLOT-D', 'Campus-Wide',
    '["Individual participation only.","Original photographs captured during the event window only.","Heavy AI manipulation or stock imagery is strictly prohibited; basic tonal grading is allowed."]'::jsonb,
    '["Round 1: On-Spot Theme Briefing","Round 2: Curated Submission & Jury Critique"]'::jsonb,
    '["Theme Interpretation (30%)","Composition & Lighting (35%)","Storytelling Impact (25%)","Technical Clarity (10%)"]'::jsonb,
    '["DSLR / Mirrorless Camera or Smartphone","Data Cable / Card Reader","Valid College ID Card"]'::jsonb,
    TRUE, TRUE, 8
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.schedules (title, description, start_time, end_time, venue_hall, phase, is_confirmed, sort_order)
VALUES
  ('Participant Check-In & Pass Verification', 'Digital QR pass scanning, delegate kit collection, and event desk reporting.', 'TBA', NULL, 'Main Reception Desk', 'check_in', FALSE, 1),
  ('Royal Inauguration Ceremony', 'Lighting of the lamp, welcome address, and formal opening of AVIAN 2027.', 'TBA', NULL, 'Main Auditorium', 'ceremony', FALSE, 2),
  ('Preliminary Competition Rounds', 'Parallel opening rounds across management arenas.', 'TBA', NULL, 'Designated Competition Halls', 'prelims', FALSE, 3),
  ('Refreshments & Lunch Break', 'Delegate dining and networking recess.', 'TBA', NULL, 'Campus Dining Pavilion', 'break', FALSE, 4),
  ('Championship Final Rounds', 'Flagship finals including The Crown, Market Mafia, and Brand Wars.', 'TBA', NULL, 'Main Auditorium & Seminar Halls', 'finals', FALSE, 5),
  ('Prize Distribution & Valedictory Ceremony', 'Crowning of champions, rolling trophy presentation, and vote of thanks.', 'TBA', NULL, 'Main Auditorium', 'valedictory', FALSE, 6);

INSERT INTO public.faqs (category, question, answer, sort_order)
VALUES
  ('Eligibility', 'Who is eligible to participate in AVIAN 2027?', 'Bonafide undergraduate and postgraduate students from recognized colleges and universities may participate. Carrying a valid institutional ID card is mandatory on the event day.', 1),
  ('Registration', 'How do I register for AVIAN 2027?', 'Complete the online multi-step registration form on this website. Upon successful submission, a unique Registration ID (e.g., AV27-000001) and Digital Event Pass with a secure QR code are generated.', 2),
  ('Fees', 'What is the registration fee?', 'Official registration fee structures are configured by the organizing committee and displayed live during Step 3 and Step 5 of the registration wizard.', 3),
  ('Teams', 'Can students from different colleges form a single team?', 'Unless explicitly stated in a specific competition rulebook, all members of a team must belong to the same institution.', 4),
  ('Participation', 'Can I register for multiple competitions?', 'Yes, participants may register for multiple non-conflicting competitions up to the maximum event limit configured by the organizers. The registration portal automatically checks for schedule conflicts.', 5),
  ('Documents', 'What documents must I bring on the event day?', 'Bring your valid College ID card and your AVIAN 2027 Digital Event Pass (PDF on mobile or printed copy) for QR check-in.', 6),
  ('Certificates', 'Will participation and winner certificates be provided?', 'Yes. Verified participants who check in and compete will receive official digital/printed certificates carrying a unique verification code.', 7),
  ('Venue', 'Where is AVIAN 2027 held?', 'Annai Vailankanni Arts and Science College, Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007.', 8);
