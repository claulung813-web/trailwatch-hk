/* TrailWatch HK — website design v3 (Figma "Web UI · Style v3" / "Web UI · iPhone 18").
   Loaded after app.js on website pages only: replaces the shared header, footer and
   card renderers. /app and /cms keep the originals. */
(function () {
  const IMG = "assets/v3/";
  const copy = {
    en: {
      view_all: "View all",
      v3_support: "Support us", v3_donation: "Donation", v3_community: "Community", v3_articles: "Articles", v3_get_app: "Get the app",
      v3_account_settings: "Account settings", v3_subscriptions: "My subscriptions", v3_my_profile: "My profile",
      v3_ft_routes: "Routes & trails", v3_ft_themes: "Trail themes", v3_ft_help: "Help", v3_ft_contact: "Contact us", v3_ft_news: "Newsletter",
      v3_ft_ctc: "Country Trails Challenge", v3_ft_backyard: "Backyard trails", v3_ft_premium: "Premium", v3_ft_terms: "Terms and conditions", v3_ft_privacy: "Privacy policy",
      v3_ft_org: "Plan Hong Kong trails on a big screen, then track them in the app. TrailWatch is a project of Parks and Trails Limited, an S88 charity promoting nature for all.",
      v3_photo_credit: "Sunset Peak photograph: Nhk9, via Wikimedia Commons, CC BY-SA 4.0.",
      v3_home_eyebrow: "Hong Kong trails", v3_home_h1: "Care for Nature", v3_home_sub: "Empower hikers for easy nature access and stewardship",
      v3_home_body: "Hong Kong hiking app for GPS route tracking, trail planning, incident reports, and offline maps.",
      v3_home_explore: "Explore trails", v3_home_plan: "Plan a route", v3_home_note: "Tracking is app-only. Plan here, then hike and record in the TrailWatch app.",
      v3_theme_accessible: "Barrier-free and family-friendly routes.", v3_theme_backyard: "Short countryside walks close to home.", v3_theme_coastal: "Hong Kong Island’s harbourfront challenge.",
      v3_fig_routes: "Total routes created", v3_fig_km: "Distance logged by hikers", v3_fig_inc: "Incidents reported",
      v3_app_eyebrow: "The app", v3_app_h: "Record the trail as you walk it", v3_app_p: "Follow a route, track the hike, and report what you find. Live maps and tracking stay in the TrailWatch app.",
      v3_don_h: "Donate to TrailWatch", v3_don_p: "Support trails, nature education, and conservation in Hong Kong country parks. Every gift keeps the work going.", v3_don_tax: "Donations of HK$100 or above are tax deductible. Receipts are sent by email.", v3_donate: "Donate",
      v3_news_h: "Subscribe to our newsletter", v3_news_p: "Culture, history, and ecology of Hong Kong trails, every so often.", v3_email_ph: "Email address", v3_subscribe: "Subscribe",
      v3_upvotes: "upvotes", v3_search: "Search", v3_advanced: "Advanced search", v3_close: "Close", v3_clear: "Clear filters", v3_show_trails: "Show trails", v3_show_results: "Show results",
      v3_ec: "Editor's Choice", v3_search_res: "Results for “{q}”", v3_n_trails: "{n} trail(s)", v3_latest_user: "Latest User Trails", v3_unlocked: "unlocked a new badge", v3_badge_ach: "Badge achievement", v3_cheered: "{n} hikers cheered this achievement", v3_moving_t: "Moving", v3_best_split: "Best split", v3_descent: "Descent", v3_geo_photos: "Geo-tagged along your recorded route", v3_gain_word: "gain", v3_max_word: "max", v3_fullscreen: "Full screen", v3_zoom_in: "Zoom in", v3_zoom_out: "Zoom out", v3_photo_place: "Photo location",
      v3_view_map: "Viewing {t} · {n} completed trails across {d} districts", v3_sel: "Selected", v3_overall_n: "All {n} completed trails across Hong Kong · Select a completed trail below to focus", v3_hl_climb: "Highest climb", v3_hl_max: "Max elevation", v3_hl_region: "Most visited region", v3_hl_single: "Single hike", v3_hl_peak: "Peak altitude", v3_hl_reg_sub: "{n} completed hikes · {p}% of all activities", v3_hl_dist: "Best month & best year by distance", v3_hl_rec: "Best month & best year by no. of records", v3_best_month: "Best month", v3_best_year: "Best year", v3_year: "Year {y}", v3_n_records: "{n} records", v3_activities: "activities", v3_avg_word: "Average", v3_by_month: "By month", v3_by_year: "By year",
      v3_gh_when: "When", v3_gh_time: "Start time", v3_trail: "Trail", v3_trail_pick: "Search and pick a trail route", v3_trail_ph: "Search trails", v3_pace_l: "Pace", v3_pace_ph: "e.g. Easy · ~3h", v3_details: "Details", v3_create_gh: "Create group hike", v3_title: "Title", v3_n_left: "{n} left", v3_statistics_link: "View statistics",
      v3_photo_story: "Photo story", v3_ridges: "Hong Kong ridges in photographs", v3_ridges_p: "A gallery post: six trail photographs, each with a place caption. The story is the pictures.", v3_art_more: "Read the full article on the TrailWatch blog", v3_related: "Related routes",
      v3_u15: "Under 15 km", v3_u4: "Under 4 hrs", v3_reg_hk: "Hong Kong Island", v3_reg_kln: "Kowloon", v3_reg_nt: "New Territories", v3_reg_isl: "Outlying Islands", filter_region: "Region",
      v3_adv_sub: "Switch to Advanced Edit to tap and drag route points, move milestones & POIs, draw from existing points, or import/export .gpx packages.", v3_adv_p: "Tap and drag any point, start/end, via milestone, or POI.", v3_t_pan: "Pan", v3_t_pan_p: "Move & zoom map without shifting route points", v3_t_sel: "Select", v3_t_sel_p: "Tap & drag route points, Start/End, Vias & POIs", v3_t_draw: "Draw route", v3_t_draw_p: "Draw new segments starting & ending on existing points", v3_t_erase: "Eraser", v3_t_erase_p: "Remove existing points; route stays a single line", v3_active: "(Active)", v3_points: "Points", v3_vias: "Vias", v3_pois: "POIs", v3_redo: "Redo", v3_save_edit: "Save edited route", v3_opts: "Route options", v3_draw: "Draw", v3_erase: "Erase", v3_draw_hint: "Draw tool starts & ends on existing points · Erase removes points while keeping a single line",
      v3_feature: "Latest Feature", v3_official_tag: "Official", v3_use_loc: "Use my location", v3_loc_cur: "Current location", v3_loc_fail: "Location is not available. Type the place instead.", v3_max1: "Max 1 photo per comment", v3_add_photo: "Add photo", v3_replace_photo: "Replace photo (1/1)", v3_remove_photo: "Remove photo", v3_report: "Report", v3_rep_all: "See all incident reports", v3_nobody: "No hikers have confirmed this yet.", v3_confirmed: "Confirmed by {n} hiker(s)", v3_photos_n: "{n} photo(s)", v3_start_dot: "Start · ", v3_end_dot: "End · ", v3_gps_track: "Recorded GPS track", v3_gps_rec: "GPS recorded", v3_max: "Max", v3_export_gpx: "Export GPX", v3_when: "When", v3_meeting: "Meeting point", v3_spots: "Spots", v3_overview: "Overview", v3_people: "People", v3_discussion: "Discussion", v3_invite: "Invite friends", v3_dup: "Duplicate", v3_storage_full: "Browser storage is full. Try a smaller photo.",
      v3_reg_sub: "Save routes, votes, and plans on the web.", v3_name: "Name", v3_password: "Password", v3_pw_short: "Use at least 8 characters.", v3_create: "Create account", v3_new_tw: "New to TrailWatch?", v3_vlead: "Trail clean-ups, outreach, and citizen science with Parks and Trails.", v3_v1p: "Trail clean-up — weekend waste audits on coastal and backyard trails.", v3_v2p: "Outreach — nature education at events and school walks.", v3_v3p: "Citizen science — tree and wildlife records that feed TrailWatch maps.", v3_avail_ph: "Availability, e.g. weekend mornings", v3_v_sub2: "Join a countryside programme with Parks and Trails.", v3_g1q: "Send a Premium year by email. They redeem it with the code we send.", v3_g2q: "Pay now. We email the recipient a redemption code after checkout.", v3_gnote2: "A short note (optional)", v3_more_about: "More about TrailWatch", v3_up_cta: "Upgrade to Premium", v3_try_demo: "Try the app in your browser", v3_amt_ph: "Other amount (HKD)",
      v3_change_cover: "Change cover", v3_change_photo: "Change photo", v3_profile_photo: "Profile photo", v3_disp_name: "Display name", v3_disp_badge: "Displayed badge", v3_badge_note: "Shown beside your name on profile & community posts", v3_change: "Change", v3_save_changes: "Save changes", v3_photo_bad: "That photo could not be read. Try a JPG or PNG.", v3_all_time: "All time", v3_this_year: "This year", v3_this_month: "This month", v3_elev_gain: "Elevation gain", v3_pace_perf: "Pace performance (by year)", v3_fastest: "Fastest", v3_act_trend: "Activity trend", v3_dist_trend: "Distance trend (km)", v3_elev_trend: "Elevation trend (m gain)", v3_region_h: "Region distribution (by Hong Kong district)", v3_gh_new: "New group hike", v3_gh_newp: "Set a time, a meeting point, and how many people can join.", v3_cover: "Cover", v3_longest: "Longest hike", v3_upcoming: "Upcoming", v3_past: "Past", v3_no_posts: "You have not posted yet.",
      v3_showing: "Showing", v3_of: "of", v3_per_page: "per page", v3_prev: "Previous page", v3_next: "Next page",
      v3_ex_sub: "Routes, records, and incident reports. Browse Editor’s Choice, themes — or open your plans.", v3_ex_inc_sub: "Reports from the field. Add a new incident from this list.",
      v3_ex_ph: "Search trails, districts, or themes", v3_trails: "Trails", v3_records: "Latest User Records", v3_incidents: "Incident reports", v3_grid: "Grid view", v3_map: "Map", v3_editor: "Editor Choice", v3_report_inc: "Report an incident",
      v3_country: "Country / city", v3_hk: "Hong Kong", v3_all: "All", v3_any: "Any", v3_level: "Level", v3_time: "Time", v3_theme: "Theme", v3_tags: "Trail tags", v3_search_tags: "Search tags",
      v3_com_sub: "Field updates from hikers, and group hikes you can join.", v3_com_ph: "Search post keywords", v3_posts: "Posts", v3_group_hikes: "Group hikes", v3_gallery: "Gallery", v3_gh_sub: "Group hikes you can join this week.", v3_new_gh: "New group hike", v3_organised: "Organised by", v3_join: "Join", v3_view: "View",
      v3_official: "Official post", v3_track: "Track record", v3_completed: "completed a hike", v3_distance: "Distance", v3_duration: "Duration", v3_gain: "Elevation gain", v3_pace: "Avg pace", v3_sponsored: "Sponsored", v3_joined_gh: "shared a group hike", v3_gh_hint: "Click to view hike details or join",
      v3_plan_h: "Plan a route", v3_plan_sub: "Click the map to set start, end, or via points. Routes draw along trails. Uncheck Follow trails, or drag the line, to go off-path.",
      v3_track_h: "Tracking is app-only", v3_track_p: "Web Plan opens Record, then Plan, in the TrailWatch app. GPS recording, still-there, and incident reports stay on the phone.", v3_open_plan: "Open Plan in the app",
      v3_basic: "Basic mode", v3_adv_edit: "Advanced edit", v3_pin_h: "Select Pin and Add to map", v3_start: "Start here", v3_end: "End here", v3_via: "Via here", v3_poi: "Add point of interest", v3_undo: "Undo",
      v3_e_dist: "Est. distance", v3_e_dur: "Est. duration", v3_e_asc: "Est. ascent", v3_e_desc: "Est. descent", v3_save_plan: "Save plan", v3_import: "Import .gpx", v3_export: "Export .gpx", v3_reverse: "Reverse", v3_elev: "Elevation", v3_route_details: "Route details", v3_plan_title: "Plan title", v3_notes: "Notes", v3_default_tags: "Default tags only",
      v3_gpx_bad: "That file has no track or route points.", v3_gpx_none: "Add at least two points before exporting.", v3_gpx_ok: "Route imported.", v3_gain_lbl: "gain", v3_adv_h: "Advanced route editor",
      v3_open_app: "Open in the app", v3_save: "Save", v3_route: "Route", v3_live_stays: "Live tracking stays in the app.", v3_elev_change: "Elev. change", v3_difficulty: "Difficulty", v3_elev_range: "Elev. range", v3_votes: "Votes", v3_rating: "Rating", v3_about: "About", v3_why: "Why for you", v3_transport: "Transport", v3_photos: "Photos", v3_stop_start: "Start", v3_stop_end: "End", v3_via_stop: "Via point",
      v3_transport_p: "Check KMB, Citybus or the MTR app for the stops nearest the start and end before you set off.", v3_notes_p: "Check the weather and Hong Kong Observatory warnings before you go. Carry water and tell someone your route.",
      v3_sup_h: "Resources", v3_sup_sub: "About us, support, and answers stay on the web. Reporting an incident still happens in the app.", v3_about_h: "About us", v3_motto: "Enjoy · Share · Protect · Develop", v3_about_p: "The mobile app TrailWatch lets people track their hikes, share incidents, and take part in caring for Hong Kong’s countryside.",
      v3_ctc_p: "A Parks and Trails programme that invites hikers to complete themed trail challenges and record their journeys in TrailWatch.", v3_tree_p: "Tree-planting and tree-guardian activities that connect hiking with countryside restoration.", v3_back_p: "Neighbourhood trails on the urban fringe — short walks that bring nature closer to home.",
      v3_badges: "Badges", v3_bd_earned: "Earned", v3_bd_prog: "In progress", v3_bd_earned_p: "Feature one badge to show beside your name.", v3_bd_prog_p: "Keep going. These badges are still open.",
      v3_bg_geo: "Geographical", v3_bg_geo_p: "Peaks, waterfalls, reservoir circuits, ancient trails", v3_bg_dist: "Distance milestones", v3_bg_four: "Four long trails", v3_bg_over: "Overseas tracking", v3_bg_host: "Hike organizing", v3_bg_inc: "Incident reporting", v3_bg_vol: "Volunteering", v3_bg_photo: "Photos uploading", v3_bg_don: "Donations", v3_bg_env: "Environmental care",
      v3_bd_peaks: "Reach the summit on a logged hike.", v3_bd_waterfalls: "Pass the waterfall on a logged hike.", v3_bd_reservoir: "Finish one full reservoir circuit.", v3_bd_ancient: "Walk a listed ancient trail.", v3_bd_distance: "Record {n} km of hiking.", v3_bd_four_trails: "Finish every stage of the {name} Trail.", v3_bd_overseas: "Log hikes outside Hong Kong.", v3_bd_group_org: "Host group hikes for other people.", v3_bd_incidents: "Submit reports about incidents.", v3_bd_volunteer: "Join trail volunteering.", v3_bd_photos: "Upload photos from a hike.", v3_bd_donation: "Donate any amount to TrailWatch.", v3_bd_env_care: "Help clean up the countryside.",
      v3_sup2_h: "Support TrailWatch", v3_sup2_p: "Donations, volunteering, and gift subscriptions each have their own page.", v3_vol: "Volunteer", v3_gift: "Gift a subscription", v3_sd: "Support trails, nature education, and conservation. Choose an amount and send a receipt by email.", v3_sv: "Trail clean-ups, outreach, and citizen science with Parks and Trails.", v3_sg: "Give someone a year of TrailWatch Premium — by email, or pay at checkout.", v3_open: "Open",
      v3_faq_p: "Answers about Premium, tracking, offline maps, and incident reports.", v3_fq1: "What are the features of TrailWatch Premium?", v3_fa1: "Annual Premium includes unlimited photo storage and unlimited local and offline maps.", v3_fq2: "How much does TrailWatch Premium cost?", v3_fa2: "Individual is HK$300 per year. Family is HK$950 per year for up to 4 people.", v3_fq3: "How does TrailWatch follow up on an incident report?", v3_fa3: "Follow-up applies to reports made with Incident Report in the app, after they are reviewed.", v3_faq_all: "All questions",
      v3_contact_p: "Questions about the charity, MyTree, or the website come here. Safety alerts during a hike go through the app.", v3_email: "Email", v3_message: "Message", v3_send: "Send",
      v3_art_sub: "Filter by type tag — full articles open on the TrailWatch blog.", v3_home: "Home",
      v3_d_h: "Donate", v3_d_sub: "Support trails, nature education, and conservation.", v3_d_p: "Support trails, nature education, and conservation. Every gift helps keep trails mapped and incidents followed up.", v3_once: "Give once", v3_monthly: "Monthly", v3_amount: "Donation amount (HKD)", v3_receipt: "Name on receipt", v3_pay: "Payment method", v3_card: "Credit / debit card", v3_confirm: "Confirm & Donate", v3_other_amt: "Other amount",
      v3_v_sub: "Join a stewardship programme with Parks and Trails.", v3_v_p: "Join trail clean-ups, outreach days, and citizen science programmes.", v3_v1: "Trail clean-up", v3_v2: "Outreach", v3_v3: "Citizen science", v3_fullname: "Full name", v3_avail: "Availability", v3_apply: "Apply to volunteer",
      v3_g_sub: "Give someone a year of TrailWatch Premium.", v3_g_p: "Give someone a year of TrailWatch Premium — by email, or pay at checkout.", v3_g1: "Gift by email", v3_g1p: "We send the gift to your recipient with your note.", v3_g2: "Gift at checkout", v3_g2p: "Choose a plan and pay now.", v3_yourname: "Your name", v3_youremail: "Your email", v3_rname: "Recipient name", v3_remail: "Recipient email", v3_gnote: "Add a note (optional)", v3_gsend: "Send gift email", v3_checkout: "Continue to checkout", v3_ind: "Individual", v3_fam: "Family",
      v3_app_sub: "Record a hike, follow a route, and report what you find. Tracking and live maps stay in the TrailWatch app.", v3_dl_h: "Download TrailWatch", v3_dl_p: "Available on the App Store and Google Play. Scan the code with your phone to open the download page.", v3_scan: "Scan to download", v3_feat: "Features", v3_feat_p: "Everything you need once you are on the trail.",
      v3_f1: "Record a hike", v3_f1p: "Track distance, time, pace, and elevation while you walk.", v3_f2: "Follow a route", v3_f2p: "Open a plan and walk it with the map in your hand.", v3_f3: "Report an incident", v3_f3p: "Mark dumping, tree cutting, and other damage where you stand.", v3_f4: "Add photos", v3_f4p: "Attach pictures when you save the trail record.", v3_f5: "Save and share", v3_f5p: "Keep the record on your account and share it with the community.", v3_f6: "Trail tags", v3_f6p: "Add a default tag, such as Heritage or Country Trail, when you save.",
      v3_up_h: "Upgrade to Premium", v3_up_p: "Free covers the hike. Premium keeps every photo and every offline map.", v3_c_feat: "Feature", v3_c_free: "Free", v3_c_prem: "Premium", v3_r1: "Record, follow, and report", v3_r2: "Photo uploads and posts", v3_r3: "Offline maps", v3_r4: "Detailed Statistic", v3_r5: "Subscription", v3_lim_m: "Monthly Limit", v3_lim: "Limited", v3_unl: "Unlimited", v3_inc: "Included", v3_notinc: "Not included", v3_peryear: "per year", v3_orfam: "Family HK$950 / year",
      v3_login_p: "Use your TrailWatch account.", v3_climbed: "Hiked", v3_elevs: "Elevations", v3_hikes: "Hikes", v3_edit_profile: "Edit profile", v3_my_hikes: "My Hikes", v3_socials: "Socials", v3_saved: "Saved", v3_p_plans: "My planned routes", v3_p_groups: "My group hikes", v3_p_inc: "My incident reports", v3_p_rec: "My records", v3_friends: "Friends", v3_my_posts: "My posts", v3_saved_routes: "Saved routes", v3_saved_posts: "Saved posts", v3_nothing_saved: "Nothing saved yet.", v3_badge: "Badge", v3_statistics: "Statistics",
      v3_stats_h: "Hiking Statistics", v3_total_dist: "Total distance", v3_total_hikes: "Total hikes", v3_moving: "Moving time", v3_avg_pace: "Average pace", v3_best_pace: "Best pace", v3_overall_map: "Trail overall map", v3_overall_p: "Your completed trails across Hong Kong", v3_hl: "Highlights", v3_hl_p: "All-time personal milestones and peak performance", v3_top: "Top records", v3_ins: "Insights", v3_ins_p: "Long-term pace, volume, elevation, and district breakdown",
      v3_inc_verify: "Hiker verification", v3_still: "Still there", v3_notthere: "Not there", v3_verify_p: "Passed by recently? Tell other hikers what you saw.", v3_comments: "Comments", v3_comments_p: "Add trail condition updates", v3_comment_ph: "What did you see on the trail?", v3_post_comment: "Post comment", v3_report_post: "Report post", v3_reported: "Thanks — our team will review this post.", v3_by: "Reported by", v3_no_comments: "No comments yet.", v3_thanks_vote: "Thanks for confirming.",
      v3_rep_h: "Report", v3_rep_sub: "Tell other hikers what you found on the trail.", v3_rep_form: "Incident report", v3_rep_type: "Incident type", v3_rep_photo: "Add a photo", v3_rep_loc: "Location", v3_rep_title: "Title", v3_rep_desc: "Description", v3_rep_submit: "Submit report", v3_rep_ok: "Report submitted. We will review it before it is published.", v3_rep_need: "Check the highlighted fields.", v3_required: "This field is required.", v3_bad_email: "Enter a valid email address.", v3_loc_ph: "Nearest trail, marker, or place", v3_photo_added: "Photo added", v3_photo_big: "That photo is too large. Choose one under 2 MB.",
      v3_share: "Share", v3_total_time: "Total time", v3_elev_pace: "Elevation & pace profile", v3_hike_photos: "Hike photos", v3_recorded_by: "Recorded by", v3_track_rec: "Track record", v3_notes_tags: "Hike notes & tags", v3_copied: "Link copied.", v3_menu_close: "Close menu", v3_banner: "Banner",
      v3_poi_h: "Add point of interest", v3_poi_edit: "Edit point of interest", v3_poi_on: "Dropped on {r}", v3_poi_onroute: "On route", v3_poi_offroute: "Off route", v3_poi_name: "Name", v3_poi_ph: "Viewpoint, water stop, junction…", v3_poi_clear: "Clear name",
      v3_photo: "Photo", v3_optional: "Optional", v3_upload_photo: "Upload photo", v3_upload_hint: "JPG or PNG, max 10 MB", v3_photo_10: "Choose a JPG or PNG photo under 10 MB.", v3_poi_remove: "Remove POI", v3_poi_save: "Save POI", v3_poi_removed: "{n} removed",
      v3_gpx_h: "Import & Export GPX Package", v3_gpx_p: "Transfer routes as standard .gpx files including editable track points, milestones, and POIs.", v3_gpx_meta: "GPX 1.1 package · {kb} KB · Single continuous track", v3_gpx_dl: "Download .gpx",
      v3_gpx_c1: "Single route track (<trk> · {n} pts)", v3_gpx_c2: "Start, End & Via milestones ({n} <wpt>)", v3_gpx_c3: "Custom POIs & labels ({n} <wpt>)", v3_gpx_c4: "Elevation gain & metadata ({n} m)", v3_gpx_empty: "No route to export yet", v3_gpx_empty_p: "Add a start and an end point on the map first.",
      v3_gpx_drop: "Drop a .gpx file here to import", v3_gpx_drop_p: "Track points convert automatically into an editable single-route series, preserving Start/End, Via milestones, and POIs.", v3_gpx_browse: "Browse .gpx file",
      v3_d_first: "Click the map to place the start point", v3_d_idle: "Click an existing point to start drawing", v3_d_end: "Add points outward, then click Done or double-click the last point", v3_d_mid: "Trace the detour, then click another route point to replace the old section", v3_d_need: "Start on an existing point", v3_d_need_p: "Click a route point or pin first, so the route stays one line.", v3_d_close: "Finish on an existing point", v3_d_close_p: "Click another route point to close the detour.",
      v3_done: "Done", v3_cancel: "Cancel", v3_route_updated: "Route updated", v3_d_replaced: "Old section replaced", v3_d_extended: "Route extended",
      v3_n_saved: "Saved", v3_n_submitted: "Submitted", v3_n_offline: "Saved offline", v3_n_offline_p: "Will sync automatically when back online", v3_n_fail: "Couldn't submit", v3_n_fail_p: "Fix {n} highlighted field(s) and retry", v3_n_review: "Review", v3_plan_saved: "Plan saved to your drafts", v3_profile_saved: "Your profile is up to date",
      v3_bar_bad: "Please fix {n} highlighted field(s) below.", v3_bar_ok: "All required fields look good.",
      v3_rp_h: "Report this post?", v3_rp_p: "This incident report will be flagged for our moderation team to review. No additional details are required.", v3_rp_c: "This comment will be flagged for our moderation team to review. No additional details are required.", v3_rp_short: "Report", v3_comment: "Comment",
      v3_inv_h: "Invite friends to hike", v3_spots_left: "{n} spots left", v3_inv_copy: "Copy link", v3_inv_search: "Search friends by name, email, or @handle…", v3_inv_sel: "Selected ({n}):", v3_inv_btn: "Invite", v3_inv_invited: "Invited", v3_inv_joined: "Joined", v3_inv_already: "Already joined this hike", v3_inv_sent: "Invite sent {t}", v3_inv_together: "{n} hikes together", v3_inv_note: "Optional note", v3_inv_send: "Send invites ({n})", v3_inv_ok: "{n} friend(s) invited", v3_inv_none: "No friends match that search.",
      v3_ago_now: "just now", v3_ago_m: "{n}m ago", v3_ago_h: "{n}h ago", v3_ago_d: "{n}d ago",
      v3_hr_tab: "Hike records", v3_hr_h: "Participants' hike records ({n} completed)", v3_hr_done: "Completed {t}", v3_hr_photos: "{n} hike photo(s) attached · Click to view full track record", v3_hr_none: "No photos uploaded · Showing recorded trail route · Click to view details", v3_hr_only: "Route only", v3_hr_route: "Trail route", v3_hr_empty: "No hike records yet", v3_hr_empty_p: "Records appear here once participants finish the hike and save their track.", v3_hr_gain: "gain",
      v3_gpx_h_s: "GPX Route Package", v3_gpx_p_s: "Export or import .gpx track, milestones & POIs", v3_gpx_dl_s: "Download .gpx file", v3_gpx_drop_s: "Import .gpx route package", v3_gpx_drop_ps: "Imports track as editable points & restores Start/End, Via milestones, and custom POIs.", v3_gpx_browse_s: "Choose .gpx file", v3_inv_copy_s: "Copy", v3_hr_h_s: "Participants' hike records ({n})",
      v3_sub_h: "Subscribe to Premium", v3_sub_p: "Upgrade to unlock distance, elevation, your monthly stats, and the trail map.", v3_upgrade: "Upgrade",
    },
    zh: {
      view_all: "查看全部",
      v3_support: "支持我們", v3_donation: "捐款", v3_community: "社群", v3_articles: "文章", v3_get_app: "下載 App",
      v3_account_settings: "帳戶設定", v3_subscriptions: "我的訂閱", v3_my_profile: "我的檔案",
      v3_ft_routes: "路線與山徑", v3_ft_themes: "山徑主題", v3_ft_help: "幫助", v3_ft_contact: "聯絡我們", v3_ft_news: "電子通訊",
      v3_ft_ctc: "郊野徑挑戰", v3_ft_backyard: "後花園山徑", v3_ft_premium: "Premium", v3_ft_terms: "條款及細則", v3_ft_privacy: "私隱政策",
      v3_ft_org: "在大螢幕規劃香港山徑，再用 App 追蹤。TrailWatch 是 Parks and Trails Limited 的項目，該機構為《稅務條例》第 88 條認可慈善機構，致力推廣自然共享。",
      v3_photo_credit: "大東山照片：Nhk9，來自 Wikimedia Commons，CC BY-SA 4.0。",
      v3_home_eyebrow: "香港山徑", v3_home_h1: "關愛自然", v3_home_sub: "讓行山人士輕鬆親近自然，一同守護郊野",
      v3_home_body: "香港行山 App：GPS 路線追蹤、路線規劃、事故舉報及離線地圖。",
      v3_home_explore: "探索山徑", v3_home_plan: "規劃路線", v3_home_note: "追蹤功能只限 App。在此規劃，再用 TrailWatch App 行山及記錄。",
      v3_theme_accessible: "無障礙及親子路線。", v3_theme_backyard: "鄰近社區的短途郊遊。", v3_theme_coastal: "港島海濱挑戰。",
      v3_fig_routes: "已建立路線總數", v3_fig_km: "行山人士記錄里數", v3_fig_inc: "已舉報事故",
      v3_app_eyebrow: "手機 App", v3_app_h: "邊行邊記錄你的山徑", v3_app_p: "跟隨路線、追蹤行程、舉報所見事故。實時地圖及追蹤功能在 TrailWatch App 內使用。",
      v3_don_h: "捐款支持 TrailWatch", v3_don_p: "支持香港郊野公園的山徑、自然教育及保育工作。每份捐款都讓工作得以延續。", v3_don_tax: "捐款 HK$100 或以上可獲扣稅，收據以電郵發出。", v3_donate: "捐款",
      v3_news_h: "訂閱電子通訊", v3_news_p: "不定期分享香港山徑的文化、歷史與生態。", v3_email_ph: "電郵地址", v3_subscribe: "訂閱",
      v3_upvotes: "個讚好", v3_search: "搜尋", v3_advanced: "進階搜尋", v3_close: "關閉", v3_clear: "清除篩選", v3_show_trails: "顯示路線", v3_show_results: "顯示結果",
      v3_ec: "編輯推介", v3_search_res: "「{q}」的搜尋結果", v3_n_trails: "{n} 條山徑", v3_latest_user: "最新用戶路線", v3_unlocked: "獲得新徽章", v3_badge_ach: "徽章成就", v3_cheered: "{n} 位山友為此成就打氣", v3_moving_t: "移動時間", v3_best_split: "最快分段", v3_descent: "下降", v3_geo_photos: "相片已按記錄路線標示位置", v3_gain_word: "攀升", v3_max_word: "最高", v3_fullscreen: "全螢幕", v3_zoom_in: "放大", v3_zoom_out: "縮小", v3_photo_place: "相片位置",
      v3_view_map: "正在查看{t} · 已完成 {n} 次，遍及 {d} 區", v3_sel: "已選", v3_overall_n: "全港共完成 {n} 次行山 · 選擇下方路線以查看", v3_hl_climb: "最大爬升", v3_hl_max: "最高海拔", v3_hl_region: "最常到訪地區", v3_hl_single: "單次行山", v3_hl_peak: "最高點", v3_hl_reg_sub: "完成 {n} 次 · 佔全部活動 {p}%", v3_hl_dist: "距離最佳月份及年份", v3_hl_rec: "記錄數目最佳月份及年份", v3_best_month: "最佳月份", v3_best_year: "最佳年份", v3_year: "{y} 年", v3_n_records: "{n} 次記錄", v3_activities: "次活動", v3_avg_word: "平均", v3_by_month: "按月", v3_by_year: "按年",
      v3_gh_when: "日期", v3_gh_time: "出發時間", v3_trail: "山徑", v3_trail_pick: "搜尋並選擇山徑", v3_trail_ph: "搜尋山徑", v3_pace_l: "步速", v3_pace_ph: "例如：輕鬆 · 約 3 小時", v3_details: "詳情", v3_create_gh: "建立聯誼行山", v3_title: "標題", v3_n_left: "尚餘 {n} 個", v3_statistics_link: "查看統計",
      v3_photo_story: "相片故事", v3_ridges: "鏡頭下的香港山脊", v3_ridges_p: "六張山徑相片，每張附上地點，以照片說故事。", v3_art_more: "於 TrailWatch 網誌閱讀全文", v3_related: "相關路線",
      v3_u15: "15 公里以下", v3_u4: "4 小時以下", v3_reg_hk: "香港島", v3_reg_kln: "九龍", v3_reg_nt: "新界", v3_reg_isl: "離島", filter_region: "區域",
      v3_adv_sub: "切換至進階編輯，可點按及拖曳路線點、移動里程碑及景點、由現有點延伸，或匯入／匯出 .gpx 檔案。", v3_adv_p: "點按並拖曳任何點、起點／終點、途經點或景點。", v3_t_pan: "平移", v3_t_pan_p: "移動及縮放地圖，不影響路線點", v3_t_sel: "選取", v3_t_sel_p: "點按及拖曳路線點、起終點、途經點及景點", v3_t_draw: "繪畫路線", v3_t_draw_p: "由現有的點開始及結束，繪畫新路段", v3_t_erase: "橡皮擦", v3_t_erase_p: "移除現有點，路線保持單一線條", v3_active: "（使用中）", v3_points: "點", v3_vias: "途經點", v3_pois: "景點", v3_redo: "重做", v3_save_edit: "儲存已編輯路線", v3_opts: "路線選項", v3_draw: "繪畫", v3_erase: "擦除", v3_draw_hint: "繪畫由現有的點開始及結束 · 擦除會移除點並保持單一線條",
      v3_feature: "最新專題", v3_official_tag: "官方", v3_use_loc: "使用我的位置", v3_loc_cur: "目前位置", v3_loc_fail: "未能取得位置，請輸入地點。", v3_max1: "每則留言最多 1 張相片", v3_add_photo: "加入相片", v3_replace_photo: "更換相片 (1/1)", v3_remove_photo: "移除相片", v3_report: "舉報", v3_rep_all: "查看所有事故報告", v3_nobody: "暫未有行山人士確認。", v3_confirmed: "{n} 位行山人士已確認", v3_photos_n: "{n} 張相片", v3_start_dot: "起點 · ", v3_end_dot: "終點 · ", v3_gps_track: "GPS 行程記錄", v3_gps_rec: "GPS 記錄", v3_max: "最高", v3_export_gpx: "匯出 GPX", v3_when: "日期時間", v3_meeting: "集合地點", v3_spots: "名額", v3_overview: "概覽", v3_people: "參加者", v3_discussion: "討論", v3_invite: "邀請朋友", v3_dup: "複製路線", v3_storage_full: "瀏覽器儲存空間已滿，請選用較小的相片。",
      v3_reg_sub: "在網上儲存路線、投票及行程。", v3_name: "姓名", v3_password: "密碼", v3_pw_short: "請輸入至少 8 個字元。", v3_create: "建立帳戶", v3_new_tw: "未有 TrailWatch 帳戶？", v3_vlead: "與 Parks and Trails 一起參與山徑清潔、外展及公民科學。", v3_v1p: "山徑清潔 — 週末於海岸及後花園山徑進行垃圾調查。", v3_v2p: "外展 — 於活動及學校導賞推廣自然教育。", v3_v3p: "公民科學 — 記錄樹木及野生動物，豐富 TrailWatch 地圖。", v3_avail_ph: "可參與時間，例如週末早上", v3_v_sub2: "參與 Parks and Trails 的郊野計劃。", v3_g1q: "以電郵送出一年 Premium，對方以我們發出的代碼兌換。", v3_g2q: "立即付款。付款後，我們會把兌換碼電郵給收禮人。", v3_gnote2: "短訊（選填）", v3_more_about: "更多關於 TrailWatch", v3_up_cta: "升級至 Premium", v3_try_demo: "在瀏覽器試用 App", v3_amt_ph: "其他金額（港幣）",
      v3_change_cover: "更換封面", v3_change_photo: "更換相片", v3_profile_photo: "個人相片", v3_disp_name: "顯示名稱", v3_disp_badge: "展示徽章", v3_badge_note: "顯示於個人檔案及社群帖文的名稱旁", v3_change: "更換", v3_save_changes: "儲存變更", v3_photo_bad: "未能讀取相片，請嘗試 JPG 或 PNG。", v3_all_time: "全部時間", v3_this_year: "今年", v3_this_month: "本月", v3_elev_gain: "累積爬升", v3_pace_perf: "步速表現（按年）", v3_fastest: "最快", v3_act_trend: "活動趨勢", v3_dist_trend: "距離趨勢（公里）", v3_elev_trend: "爬升趨勢（米）", v3_region_h: "地區分佈（按香港分區）", v3_gh_new: "新增聯誼行山", v3_gh_newp: "設定時間、集合地點及人數上限。", v3_cover: "封面", v3_longest: "最長行程", v3_upcoming: "即將舉行", v3_past: "已結束", v3_no_posts: "你尚未發佈帖文。",
      v3_showing: "顯示", v3_of: "／共", v3_per_page: "項／頁", v3_prev: "上一頁", v3_next: "下一頁",
      v3_ex_sub: "路線、記錄及事故報告。瀏覽編輯推介、主題，或開啟你的計劃。", v3_ex_inc_sub: "來自山徑的報告。可在此新增事故。",
      v3_ex_ph: "搜尋山徑、地區或主題", v3_trails: "山徑", v3_records: "最新用戶記錄", v3_incidents: "事故報告", v3_grid: "網格", v3_map: "地圖", v3_editor: "編輯推介", v3_report_inc: "舉報事故",
      v3_country: "國家／城市", v3_hk: "香港", v3_all: "全部", v3_any: "不限", v3_level: "難度", v3_time: "時間", v3_theme: "主題", v3_tags: "山徑標籤", v3_search_tags: "搜尋標籤",
      v3_com_sub: "行山人士的現場消息，以及可參加的聯誼行山。", v3_com_ph: "搜尋帖文關鍵字", v3_posts: "帖文", v3_group_hikes: "聯誼行山", v3_gallery: "相片集", v3_gh_sub: "本週可參加的聯誼行山。", v3_new_gh: "新增聯誼行山", v3_organised: "主辦：", v3_join: "參加", v3_view: "查看",
      v3_official: "官方帖文", v3_track: "行程記錄", v3_completed: "完成了一次行山", v3_distance: "距離", v3_duration: "時間", v3_gain: "攀升", v3_pace: "平均步速", v3_sponsored: "贊助", v3_joined_gh: "分享了聯誼行山", v3_gh_hint: "按此查看詳情或參加",
      v3_plan_h: "規劃路線", v3_plan_sub: "按地圖設定起點、終點或途經點，路線會沿山徑繪畫。取消「沿山徑」或拖動路線即可離開山徑。",
      v3_track_h: "追蹤功能只限 App", v3_track_p: "網頁計劃會在 TrailWatch App 的「記錄」＞「計劃」開啟。GPS 記錄、現場確認及事故舉報均在手機進行。", v3_open_plan: "在 App 開啟計劃",
      v3_basic: "基本模式", v3_adv_edit: "進階編輯", v3_pin_h: "選擇標記並加到地圖", v3_start: "設為起點", v3_end: "設為終點", v3_via: "途經此處", v3_poi: "加入興趣點", v3_undo: "復原",
      v3_e_dist: "預計距離", v3_e_dur: "預計時間", v3_e_asc: "預計上升", v3_e_desc: "預計下降", v3_save_plan: "儲存計劃", v3_import: "匯入 .gpx", v3_export: "匯出 .gpx", v3_reverse: "反向", v3_elev: "海拔", v3_route_details: "路線詳情", v3_plan_title: "計劃名稱", v3_notes: "備註", v3_default_tags: "只限預設標籤",
      v3_gpx_bad: "檔案內沒有路線點。", v3_gpx_none: "匯出前請先加入最少兩個點。", v3_gpx_ok: "已匯入路線。", v3_gain_lbl: "上升", v3_adv_h: "進階路線編輯",
      v3_open_app: "在 App 開啟", v3_save: "收藏", v3_route: "路線", v3_live_stays: "實時追蹤只限 App。", v3_elev_change: "海拔變化", v3_difficulty: "難度", v3_elev_range: "海拔範圍", v3_votes: "讚好", v3_rating: "評分", v3_about: "簡介", v3_why: "為何適合你", v3_transport: "交通", v3_photos: "相片", v3_stop_start: "起點", v3_stop_end: "終點", v3_via_stop: "途經點",
      v3_transport_p: "出發前請用九巴、城巴或港鐵 App 查看最接近起點及終點的車站。", v3_notes_p: "出發前請留意天氣及天文台警告，帶備足夠食水，並告知他人你的路線。",
      v3_sup_h: "資源", v3_sup_sub: "關於我們、支持方式及常見問題都在網頁。舉報事故仍在 App 進行。", v3_about_h: "關於我們", v3_motto: "享受 · 分享 · 保護 · 發展", v3_about_p: "TrailWatch 手機 App 讓大家追蹤行程、分享事故，一同守護香港郊野。",
      v3_ctc_p: "Parks and Trails 計劃，邀請行山人士完成主題山徑挑戰，並以 TrailWatch 記錄旅程。", v3_tree_p: "植樹及護樹活動，把行山與郊野復修連繫起來。", v3_back_p: "市區邊緣的社區山徑，短途郊遊讓自然更貼近生活。",
      v3_badges: "徽章", v3_bd_earned: "已獲得", v3_bd_prog: "進行中", v3_bd_earned_p: "選擇一個徽章，展示於你的名稱旁。", v3_bd_prog_p: "繼續努力，以下徽章仍待完成。",
      v3_bg_geo: "地理", v3_bg_geo_p: "山峰、瀑布、環塘路線、古道", v3_bg_dist: "距離里程碑", v3_bg_four: "四大長途徑", v3_bg_over: "海外追蹤", v3_bg_host: "主辦聯誼行山", v3_bg_inc: "事故報告", v3_bg_vol: "義工服務", v3_bg_photo: "上載相片", v3_bg_don: "捐款", v3_bg_env: "環境關懷",
      v3_bd_peaks: "在記錄行程中登上山頂。", v3_bd_waterfalls: "在記錄行程中途經瀑布。", v3_bd_reservoir: "完成一次環塘路線。", v3_bd_ancient: "走畢指定古道。", v3_bd_distance: "累積記錄 {n} 公里。", v3_bd_four_trails: "完成{name}所有路段。", v3_bd_overseas: "在香港境外記錄行程。", v3_bd_group_org: "為其他山友主辦聯誼行山。", v3_bd_incidents: "提交事故報告。", v3_bd_volunteer: "參與山徑義工服務。", v3_bd_photos: "上載行山相片。", v3_bd_donation: "捐款支持 TrailWatch。", v3_bd_env_care: "協助清潔郊野。",
      v3_sup2_h: "支持 TrailWatch", v3_sup2_p: "捐款、義工及禮贈訂閱各有專頁。", v3_vol: "義工", v3_gift: "禮贈訂閱", v3_sd: "支持山徑、自然教育及保育。選擇金額，收據以電郵發出。", v3_sv: "與 Parks and Trails 一同清潔山徑、外展及參與公民科學。", v3_sg: "送上一年 TrailWatch Premium：以電郵送出或於結帳付款。", v3_open: "開啟",
      v3_faq_p: "關於 Premium、追蹤、離線地圖及事故報告的解答。", v3_fq1: "TrailWatch Premium 有甚麼功能？", v3_fa1: "全年 Premium 包括無限相片儲存，以及無限本地及離線地圖。", v3_fq2: "TrailWatch Premium 收費多少？", v3_fa2: "個人每年 HK$300；家庭每年 HK$950，最多 4 人。", v3_fq3: "TrailWatch 如何跟進事故報告？", v3_fa3: "經 App「事故報告」提交的報告，審閱後會作出跟進。", v3_faq_all: "所有問題",
      v3_contact_p: "有關機構、MyTree 或網站的查詢可在此提出。行山期間的安全警報請用 App。", v3_email: "電郵", v3_message: "訊息", v3_send: "傳送",
      v3_art_sub: "按類型標籤篩選，全文於 TrailWatch 網誌開啟。", v3_home: "主頁",
      v3_d_h: "捐款", v3_d_sub: "支持山徑、自然教育及保育。", v3_d_p: "支持山徑、自然教育及保育。每份捐款都有助更新山徑地圖及跟進事故。", v3_once: "單次捐款", v3_monthly: "每月", v3_amount: "捐款金額（港幣）", v3_receipt: "收據姓名", v3_pay: "付款方式", v3_card: "信用卡／扣帳卡", v3_confirm: "確認捐款", v3_other_amt: "其他金額",
      v3_v_sub: "參與 Parks and Trails 的守護計劃。", v3_v_p: "參加山徑清潔、外展日及公民科學計劃。", v3_v1: "山徑清潔", v3_v2: "外展", v3_v3: "公民科學", v3_fullname: "姓名", v3_avail: "可參與時間", v3_apply: "申請成為義工",
      v3_g_sub: "送上一年 TrailWatch Premium。", v3_g_p: "送上一年 TrailWatch Premium：以電郵送出或於結帳付款。", v3_g1: "以電郵送贈", v3_g1p: "我們會把禮物連同你的留言寄給收禮人。", v3_g2: "結帳送贈", v3_g2p: "選擇計劃並即時付款。", v3_yourname: "你的姓名", v3_youremail: "你的電郵", v3_rname: "收禮人姓名", v3_remail: "收禮人電郵", v3_gnote: "留言（可選）", v3_gsend: "傳送禮物電郵", v3_checkout: "前往結帳", v3_ind: "個人", v3_fam: "家庭",
      v3_app_sub: "記錄行程、跟隨路線、舉報所見事故。追蹤及實時地圖在 TrailWatch App 內使用。", v3_dl_h: "下載 TrailWatch", v3_dl_p: "於 App Store 及 Google Play 提供。用手機掃描二維碼開啟下載頁。", v3_scan: "掃描下載", v3_feat: "功能", v3_feat_p: "走上山徑所需的一切。",
      v3_f1: "記錄行程", v3_f1p: "行山時追蹤距離、時間、步速及海拔。", v3_f2: "跟隨路線", v3_f2p: "開啟計劃，手持地圖上路。", v3_f3: "舉報事故", v3_f3p: "即場標示傾倒廢物、砍樹及其他破壞。", v3_f4: "加入相片", v3_f4p: "儲存記錄時附上相片。", v3_f5: "儲存及分享", v3_f5p: "把記錄存於帳戶並與社群分享。", v3_f6: "山徑標籤", v3_f6p: "儲存時加入預設標籤，例如古蹟或郊遊徑。",
      v3_up_h: "升級至 Premium", v3_up_p: "免費版足夠行山；Premium 保留每張相片及離線地圖。", v3_c_feat: "功能", v3_c_free: "免費", v3_c_prem: "Premium", v3_r1: "記錄、跟隨及舉報", v3_r2: "上載相片及帖文", v3_r3: "離線地圖", v3_r4: "詳細統計", v3_r5: "訂閱", v3_lim_m: "每月限額", v3_lim: "有限", v3_unl: "無限", v3_inc: "包括", v3_notinc: "不包括", v3_peryear: "每年", v3_orfam: "家庭 HK$950／年",
      v3_login_p: "使用你的 TrailWatch 帳戶。", v3_climbed: "已行", v3_elevs: "攀升", v3_hikes: "行山次數", v3_edit_profile: "編輯檔案", v3_my_hikes: "我的行山", v3_socials: "社交", v3_saved: "收藏", v3_p_plans: "我的路線計劃", v3_p_groups: "我的聯誼行山", v3_p_inc: "我的事故報告", v3_p_rec: "我的記錄", v3_friends: "朋友", v3_my_posts: "我的帖文", v3_saved_routes: "已收藏路線", v3_saved_posts: "已收藏帖文", v3_nothing_saved: "暫未有收藏。", v3_badge: "徽章", v3_statistics: "統計",
      v3_stats_h: "行山統計", v3_total_dist: "總距離", v3_total_hikes: "行山總數", v3_moving: "移動時間", v3_avg_pace: "平均步速", v3_best_pace: "最佳步速", v3_overall_map: "山徑總覽地圖", v3_overall_p: "你在香港完成的山徑", v3_hl: "亮點", v3_hl_p: "歷來個人里程碑及最佳表現", v3_top: "最佳記錄", v3_ins: "分析", v3_ins_p: "長期步速、行山量、海拔及地區分佈",
      v3_inc_verify: "行山人士確認", v3_still: "仍然存在", v3_notthere: "已不存在", v3_verify_p: "最近路過？告訴其他行山人士你所見。", v3_comments: "留言", v3_comments_p: "更新山徑狀況", v3_comment_ph: "你在山徑上看到甚麼？", v3_post_comment: "發表留言", v3_report_post: "檢舉帖文", v3_reported: "多謝，團隊會審閱此帖文。", v3_by: "舉報人", v3_no_comments: "暫未有留言。", v3_thanks_vote: "多謝確認。",
      v3_rep_h: "舉報", v3_rep_sub: "告訴其他行山人士你在山徑上的發現。", v3_rep_form: "事故報告", v3_rep_type: "事故類別", v3_rep_photo: "加入相片", v3_rep_loc: "位置", v3_rep_title: "標題", v3_rep_desc: "描述", v3_rep_submit: "提交報告", v3_rep_ok: "已提交報告，審閱後才會發佈。", v3_rep_need: "請檢查標示的欄位。", v3_required: "此欄必須填寫。", v3_bad_email: "請輸入有效的電郵地址。", v3_loc_ph: "最近的山徑、標距柱或地點", v3_photo_added: "已加入相片", v3_photo_big: "相片太大，請選擇 2 MB 以下的相片。",
      v3_share: "分享", v3_total_time: "總時間", v3_elev_pace: "海拔及步速圖", v3_hike_photos: "行程相片", v3_recorded_by: "記錄者：", v3_track_rec: "行程記錄", v3_notes_tags: "行程備註及標籤", v3_copied: "已複製連結。", v3_menu_close: "關閉選單", v3_banner: "橫幅",
      v3_poi_h: "加入興趣點", v3_poi_edit: "編輯興趣點", v3_poi_on: "位於{r}", v3_poi_onroute: "在路線上", v3_poi_offroute: "不在路線上", v3_poi_name: "名稱", v3_poi_ph: "觀景點、補水站、分岔路…", v3_poi_clear: "清除名稱",
      v3_photo: "相片", v3_optional: "選填", v3_upload_photo: "上載相片", v3_upload_hint: "JPG 或 PNG，最大 10 MB", v3_photo_10: "請選擇 10 MB 以下的 JPG 或 PNG 相片。", v3_poi_remove: "移除興趣點", v3_poi_save: "儲存興趣點", v3_poi_removed: "已移除{n}",
      v3_gpx_h: "匯入及匯出 GPX 檔案", v3_gpx_p: "以標準 .gpx 檔案轉移路線，包括可編輯的路線點、里程碑及興趣點。", v3_gpx_meta: "GPX 1.1 檔案 · {kb} KB · 單一連續路線", v3_gpx_dl: "下載 .gpx",
      v3_gpx_c1: "單一路線（<trk> · {n} 點）", v3_gpx_c2: "起點、終點及途經點（{n} 個 <wpt>）", v3_gpx_c3: "自訂興趣點及名稱（{n} 個 <wpt>）", v3_gpx_c4: "累積上升及資料（{n} 米）", v3_gpx_empty: "未有可匯出的路線", v3_gpx_empty_p: "請先在地圖上加入起點及終點。",
      v3_gpx_drop: "將 .gpx 檔案拖放到此處匯入", v3_gpx_drop_p: "路線點會自動轉換為可編輯的單一路線，並保留起點、終點、途經點及興趣點。", v3_gpx_browse: "選擇 .gpx 檔案",
      v3_d_first: "點擊地圖放置起點", v3_d_idle: "點擊現有的點開始繪畫", v3_d_end: "向外加入新點，然後按「完成」或雙擊最後一點", v3_d_mid: "畫出繞道路段，再點擊另一個路線點以取代舊路段", v3_d_need: "請由現有的點開始", v3_d_need_p: "先點擊路線點或標記，路線便會保持單一線條。", v3_d_close: "請在現有的點結束", v3_d_close_p: "點擊另一個路線點以完成繞道。",
      v3_done: "完成", v3_cancel: "取消", v3_route_updated: "路線已更新", v3_d_replaced: "已取代舊路段", v3_d_extended: "已延伸路線",
      v3_n_saved: "已儲存", v3_n_submitted: "已提交", v3_n_offline: "已離線儲存", v3_n_offline_p: "恢復連線後會自動同步", v3_n_fail: "未能提交", v3_n_fail_p: "請修正 {n} 個標示欄位後再試", v3_n_review: "檢視", v3_plan_saved: "計劃已儲存至草稿", v3_profile_saved: "你的檔案已更新",
      v3_bar_bad: "請修正以下 {n} 個標示欄位。", v3_bar_ok: "所有必填欄位均已填妥。",
      v3_rp_h: "舉報此帖文？", v3_rp_p: "此事故報告會交由審核團隊檢視，無需提供其他資料。", v3_rp_c: "此留言會交由審核團隊檢視，無需提供其他資料。", v3_rp_short: "舉報", v3_comment: "留言",
      v3_inv_h: "邀請朋友行山", v3_spots_left: "尚餘 {n} 個名額", v3_inv_copy: "複製連結", v3_inv_search: "以姓名、電郵或 @帳號搜尋朋友…", v3_inv_sel: "已選（{n}）：", v3_inv_btn: "邀請", v3_inv_invited: "已邀請", v3_inv_joined: "已參加", v3_inv_already: "已參加此行程", v3_inv_sent: "{t}已發出邀請", v3_inv_together: "一同行山 {n} 次", v3_inv_note: "附加訊息（選填）", v3_inv_send: "發出邀請（{n}）", v3_inv_ok: "已邀請 {n} 位朋友", v3_inv_none: "找不到相符的朋友。",
      v3_ago_now: "剛剛", v3_ago_m: "{n} 分鐘前", v3_ago_h: "{n} 小時前", v3_ago_d: "{n} 天前",
      v3_hr_tab: "行程記錄", v3_hr_h: "參加者行程記錄（{n} 人已完成）", v3_hr_done: "完成於 {t}", v3_hr_photos: "附有 {n} 張行程相片 · 點擊查看完整記錄", v3_hr_none: "未有上載相片 · 顯示已記錄路線 · 點擊查看詳情", v3_hr_only: "只有路線", v3_hr_route: "行山路線", v3_hr_empty: "未有行程記錄", v3_hr_empty_p: "參加者完成行程並儲存記錄後，會在此顯示。", v3_hr_gain: "上升",
      v3_gpx_h_s: "GPX 路線檔案", v3_gpx_p_s: "匯出或匯入 .gpx 路線、里程碑及興趣點", v3_gpx_dl_s: "下載 .gpx 檔案", v3_gpx_drop_s: "匯入 .gpx 路線檔案", v3_gpx_drop_ps: "路線會轉為可編輯的點，並還原起點、終點、途經點及自訂興趣點。", v3_gpx_browse_s: "選擇 .gpx 檔案", v3_inv_copy_s: "複製", v3_hr_h_s: "參加者行程記錄（{n}）",
      v3_sub_h: "訂閱 Premium", v3_sub_p: "升級以解鎖距離、海拔、每月統計及路線地圖。", v3_upgrade: "升級",
    },
  };
  Object.assign(TW.i18n.en, copy.en);
  Object.assign(TW.i18n.zh, copy.zh);

  const t = (k) => TW.t(k);
  const esc = (s) => TW.escapeHtml(s == null ? "" : String(s));
  const svg = (d, s) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const V3 = (TW.v3 = {
    img: IMG,
    icon: {
      heart: svg('<path d="M12 20.5s-8-4.7-8-10.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.9-8 10.6-8 10.6z"/>'),
      save: svg('<path d="M6 4h12v16.5l-6-4-6 4z"/>'),
      chev: svg('<path d="m6 9 6 6 6-6"/>', 16),
      left: svg('<path d="m15 6-6 6 6 6"/>', 18),
      right: svg('<path d="m9 6 6 6-6 6"/>', 18),
      close: svg('<path d="M6 6l12 12M18 6 6 18"/>', 22),
      menu: svg('<path d="M4 6.5h16M4 12h16M4 17.5h16"/>', 24),
      filter: svg('<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="17" r="2"/>', 22),
      grid: svg('<rect x="4" y="4" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="13" y="4" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="4" y="13" width="7" height="7" rx="1.5" fill="currentColor"/><rect x="13" y="13" width="7" height="7" rx="1.5" fill="currentColor"/>', 18),
      pin: svg('<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>', 18),
      cal: svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', 16),
      flag: svg('<path d="M5 21V4h13l-3 4.5 3 4.5H5"/>', 16),
      up: svg('<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v5h16v-5"/>', 16),
      down: svg('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4 15v5h16v-5"/>', 16),
      link: svg('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>', 18),
      expand: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 18),
      minus: svg('<path d="M6 12h12"/>', 18),
      plus: svg('<path d="M6 12h12M12 6v12"/>', 18),
      search: svg('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/>', 17),
      check: svg('<path d="m6 12.500 4 4 8-9"/>', 14),
      trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>', 17),
      file: svg('<path d="M7 3h7l4 4v14H7zM14 3v4h4"/>', 20),
      invite: svg('<circle cx="10" cy="8" r="3.500"/><path d="M3.500 20c0-3.600 2.900-6 6.500-6 1.300 0 2.500.3 3.500.9M18 13v6M15 16h6"/>', 17),
      signpost: svg('<path d="M12 3v18M8.5 21h7M5 6h11l2.5 2.5L16 11H5zM19 13.5H9L6.5 16 9 18.5h10z"/>', 44),
      photo: svg('<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>', 22),
    },
  });

  /* Figma artwork for the trails that appear in the design; other trails keep their own photo. */
  const TRAIL_ART = [
    [/dragon.?s back/i, "dragons-back", 128], [/lantau trail.*(1|12)/i, "sunset-peak", 210], [/maclehose.*(9|10)/i, "tai-mo-shan", 88],
    [/tai long sai wan|ham tin/i, "beach", 73], [/tung chung to mui wo/i, "lion-rock", 96], [/miu sam/i, "lake", 186],
  ];
  V3.art = function (r) {
    const name = String((r && (r.title || r.name)) || "");
    const hit = TRAIL_ART.find((a) => a[0].test(name));
    return hit ? { src: IMG + hit[1] + ".webp", votes: hit[2] } : { src: (r && r.image) || IMG + "green-hills.webp", votes: null };
  };

  const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const flip = (k, id) => { const m = readJson(k); if (m[id]) delete m[id]; else m[id] = 1; localStorage.setItem(k, JSON.stringify(m)); return !!m[id]; };
  V3.savedPosts = () => Object.keys(readJson("tw_v3_saved_posts"));

  try { const ava = localStorage.getItem("tw_v3_avatar"); if (ava && TW.user && TW.isLoggedIn()) TW.user.avatar = ava; } catch (e) {}

  /* ---------- Statistics charts ---------- */
  const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  TW.renderInsightBars = function (el, data) {
    if (!el) return;
    const top = Math.max(...(data || []).map((b) => b.h));
    const zhMonth = (l) => (TW.getLang() === "zh" && MONTHS.indexOf(l) >= 0 ? MONTHS.indexOf(l) + 1 + "月" : l);
    el.innerHTML = (data || []).map((b) => `<div class="bar-wrap${b.h === top ? " is-top" : ""}">${b.v ? `<div class="bar-val">${esc(b.v)}</div>` : ""}<div class="bar${b.h === top ? " top" : ""}" style="height:${b.v ? Math.round(b.h * 0.8) : b.h}%"></div><div class="bar-label">${esc(zhMonth(b.l))}</div></div>`).join("");
  };
  if (TW.renderRegionPie) {
    const pie = TW.renderRegionPie, tint = ["#0f806e", "#f5a623", "#2f5fa5", "#6fa545", "#d9692f", "#7a5ba6"];
    TW.renderRegionPie = (el, regions) => pie(el, (regions || TW.insightsDemoData().regions).map((r, i) => Object.assign({}, r, { color: tint[i % tint.length] })));
  }

  /* ---------- Header / footer ---------- */
  const NAV_KEY = { home: "home", explore: "explore", reports: "explore", hikes: "", plan: "plan", feed: "feed", join: "feed", "group-hikes": "feed", gallery: "feed", articles: "articles", about: "about", support: "about", donate: "donate" };

  renderHeader = function (active) {
    const lang = TW.getLang();
    const inn = TW.isLoggedIn();
    const on = NAV_KEY[active] || "";
    const name = inn ? TW.memberDisplayName() || t("nav_profile") : "";
    const links = [["index.html", "home", "nav_home"], ["explore.html", "explore", "nav_explore"], ["plan.html", "plan", "nav_plan"], ["feed.html", "feed", "v3_community"], ["articles.html", "articles", "v3_articles"], ["about.html", "about", "v3_support"], ["donate.html", "donate", "v3_donation"]]
      .map((l) => `<a href="${l[0]}"${on === l[1] ? ' class="active" aria-current="page"' : ""}>${t(l[2])}</a>`).join("");
    const langs = `<div class="lang-switch" role="group" aria-label="Language"><button type="button" class="${lang === "en" ? "active" : ""}" data-lang="en">EN</button><span aria-hidden="true">/</span><button type="button" class="${lang === "zh" ? "active" : ""}" data-lang="zh">繁</button></div>`;
    const notifs = inn && TW.demoNotifications ? TW.demoNotifications() : [];
    const account = inn
      ? `<div class="nav-account" id="navAccount">
          <button type="button" class="nav-account-trigger" id="accountToggle" aria-expanded="false" aria-haspopup="true">${twAvatarHtml(TW.user && TW.user.avatar, "avatar-sm", "", name)}<span class="nav-account-trigger-name">${esc(name.split(" ")[0])}</span>${V3.icon.chev}</button>
          <div class="nav-account-menu" id="accountMenu" hidden>
            <a href="profile.html">${t("v3_my_profile")}</a>
            <a href="profile.html#settings">${t("v3_account_settings")}</a>
            <a href="${TW.getMyFamilyPlan && TW.getMyFamilyPlan() ? "family.html" : "premium.html"}">${t("v3_subscriptions")}</a>
            ${notifs.length ? `<details class="v3-notifs"><summary>${t("notifications")} <span>${notifs.length}</span></summary>${notifs.map((n) => renderNotifItem(n)).join("")}</details>` : ""}
            <button type="button" class="nav-account-logout" id="accountLogout">${t("nav_logout")}</button>
          </div></div>`
      : `<a href="login.html" class="btn btn-grey" id="navLogin">${t("nav_login")}</a>`;
    return `<header class="site-header" id="siteHeader"><div class="v3-bar">
      <a href="index.html" class="logo" aria-label="TrailWatch"><img src="${IMG}logo-bird.webp" alt="" width="48" height="48" /><span>Trailwatch</span></a>
      <nav class="nav-links" id="navLinks">${links}
        <div class="v3-sheet-only">${langs}<div class="v3-sheet-cta">${inn ? `<a class="btn btn-grey" href="profile.html">${t("v3_my_profile")}</a>` : `<a class="btn btn-grey" href="login.html">${t("nav_login")}</a>`}<a class="btn btn-amber" href="get-app.html">${t("v3_get_app")}</a></div>${inn ? `<button type="button" class="v3-sheet-logout" data-v3-logout>${t("nav_logout")}</button>` : ""}</div>
      </nav>
      <div class="header-actions">${langs}${account}<a href="get-app.html" class="btn btn-amber">${t("v3_get_app")}</a></div>
      <button class="menu-toggle" id="menuToggle" aria-label="${t("menu")}" aria-expanded="false" aria-controls="navLinks"><span class="i-open">${V3.icon.menu}</span><span class="i-close">${V3.icon.close}</span></button>
    </div></header>`;
  };

  renderFooter = function () {
    const col = (h, ls) => `<div><h4>${t(h)}</h4>${ls.map((l) => `<a href="${l[0]}">${t(l[1])}</a>`).join("")}</div>`;
    return `<footer class="site-footer"><div class="container">
      <div class="footer-cols">
        ${col("footer_discover", [["explore.html", "v3_ft_routes"], ["articles.html", "v3_articles"], ["explore.html?view=themes", "v3_ft_themes"]])}
        ${col("v3_ft_help", [["faq.html", "footer_faq"], ["about.html#contact", "v3_ft_contact"], ["index.html#newsletter", "v3_ft_news"]])}
        ${col("v3_about_h", [["about.html#ctc", "v3_ft_ctc"], ["about.html#mytree", "footer_mytree_title"], ["about.html#backyard", "v3_ft_backyard"], ["premium.html", "v3_ft_premium"]])}
        ${col("footer_legal", [["terms.html", "v3_ft_terms"], ["privacy.html", "v3_ft_privacy"], ["map-credits.html", "footer_map_credits"]])}
      </div>
      <p class="footer-org">${t("v3_ft_org")}</p>
      <p class="footer-copy">${t("footer_copy")}</p>
      ${document.querySelector('[src*="sunset-peak"],[style*="sunset-peak"],#homeRecRoutes') ? `<p class="footer-copy">${t("v3_photo_credit")}</p>` : ""}
    </div></footer><div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  };

  const baseShell = initShell;
  initShell = function (active) {
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    document.querySelectorAll("[data-v3-phone]").forEach((el) => (el.innerHTML = V3.phoneHtml()));
    baseShell(active);
    const links = document.getElementById("navLinks");
    const btn = document.getElementById("menuToggle");
    const head = document.getElementById("siteHeader");
    if (btn && links) {
      const sync = () => {
        const open = links.classList.contains("open");
        head.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.setAttribute("aria-label", t(open ? "v3_menu_close" : "menu"));
      };
      btn.addEventListener("click", sync);
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("open")) { links.classList.remove("open"); sync(); btn.focus(); } });
      document.addEventListener("click", (e) => { if (links.classList.contains("open") && !head.contains(e.target)) { links.classList.remove("open"); sync(); } });
    }
    const out = document.querySelector("[data-v3-logout]");
    if (out) out.addEventListener("click", () => { TW.logoutMember(); location.href = "index.html"; });
  };

  /* ---------- Helpers ---------- */
  V3.votesHtml = function (id, base, word) {
    const mine = !!readJson("tw_v3_votes")[id];
    return `<button type="button" class="v3-votes${mine ? " on" : ""}" data-v3-vote="${esc(id)}" data-base="${base || 0}" aria-pressed="${mine}">${V3.icon.heart}<b>${(base || 0) + (mine ? 1 : 0)}</b>${word ? `<span>${t("v3_upvotes")}</span>` : ""}</button>`;
  };

  /** Renders one page of `list` into `el` and the pager into `pagerEl`. */
  V3.pager = function (el, pagerEl, html, opts) {
    let page = 1, size = 12, list = [];
    function draw() {
      const pages = Math.max(1, Math.ceil(list.length / size));
      page = Math.min(page, pages);
      const from = (page - 1) * size;
      el.innerHTML = list.slice(from, from + size).map(html).join("");
      pagerEl.hidden = !list.length;
      const nums = [];
      for (let i = Math.max(1, Math.min(page - 1, pages - 3)); i <= pages && nums.length < 4; i++) nums.push(i);
      pagerEl.innerHTML = `<p>${t("v3_showing")} <b>${from + 1}–${Math.min(from + size, list.length)}</b> ${t("v3_of")} ${list.length}</p>
        <div class="v3-pages"><button type="button" data-p="${page - 1}" aria-label="${t("v3_prev")}"${page < 2 ? " disabled" : ""}>${V3.icon.left}</button>${nums.map((n) => `<button type="button" data-p="${n}"${n === page ? ' class="active" aria-current="page"' : ""}>${n}</button>`).join("")}<button type="button" data-p="${page + 1}" aria-label="${t("v3_next")}"${page >= pages ? " disabled" : ""}>${V3.icon.right}</button></div>
        <select aria-label="${t("v3_per_page")}">${[12, 24, 48].map((n) => `<option value="${n}"${n === size ? " selected" : ""}>${n} ${t("v3_per_page")}</option>`).join("")}</select>`;
      if (opts && opts.after) opts.after();
    }
    pagerEl.addEventListener("click", (e) => {
      const b = e.target.closest("[data-p]");
      if (!b) return;
      page = Number(b.dataset.p);
      draw();
      window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 150, behavior: "smooth" });
    });
    pagerEl.addEventListener("change", (e) => { size = Number(e.target.value); page = 1; draw(); });
    return { set(l) { list = l; page = 1; draw(); } };
  };

  V3.bindDialog = function (openSel, dlgSel) {
    const d = document.querySelector(dlgSel);
    document.querySelectorAll(openSel).forEach((b) => b.addEventListener("click", () => d.showModal()));
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    return d;
  };

  const plural = (key, n) => t(key).replace("{n}", n).replace("(s)", n === 1 ? "" : "s");
  V3.plural = plural;
  /** Text with a shorter version for phones. */
  V3.both = (key, short) => `<span class="full">${t(key)}</span><span class="short">${t(short || key + "_s")}</span>`;

  /** Pop-up window: centred on desktop, bottom sheet on phones. `html` is trusted markup; escape user text first. */
  V3.modal = function (cls, html, onClose) {
    const d = document.createElement("dialog");
    d.className = "v3-mod " + cls;
    d.innerHTML = `<span class="grab" aria-hidden="true"></span><button type="button" class="x" data-x aria-label="${t("v3_close")}">${V3.icon.close}</button>${html}`;
    const h = d.querySelector("h2");
    if (h) { h.id = "v3ModH"; d.setAttribute("aria-labelledby", h.id); }
    let down = null;
    d.addEventListener("pointerdown", (e) => (down = e.target));
    d.addEventListener("click", (e) => { if ((e.target === d && down === d) || e.target.closest("[data-x]")) d.close(); });
    d.addEventListener("close", () => { d.remove(); if (onClose) onClose(); });
    document.body.appendChild(d);
    d.showModal();
    return d;
  };

  /** Messages. kind: saved (dark), done (green), info (white), bad (red). */
  V3.notify = function (o) {
    let box = document.getElementById("v3Toasts");
    if (!box) {
      box = document.createElement("div");
      box.id = "v3Toasts";
      box.className = "v3-toasts";
      if (box.showPopover) box.popover = "manual";
      document.body.appendChild(box);
    }
    /* Re-opening puts the messages above any pop-up window that is open. */
    if (box.showPopover) { if (box.matches(":popover-open")) box.hidePopover(); box.showPopover(); }
    /* A new result replaces an earlier error. */
    if (o.kind !== "info") box.querySelectorAll(".bad").forEach((x) => x.remove());
    const el = document.createElement("div");
    el.className = "v3-note " + (o.kind || "saved");
    el.setAttribute("role", o.kind === "bad" ? "alert" : "status");
    el.innerHTML = `<i>${o.kind === "bad" ? "!" : o.kind === "info" ? "i" : V3.icon.check}</i><p><b>${esc(o.title)}</b>${o.text ? `<span>${esc(o.text)}</span>` : ""}</p>${o.action ? `<button type="button" class="act">${esc(o.action)}</button>` : ""}<button type="button" class="nx" aria-label="${t("v3_close")}">${V3.icon.close}</button>`;
    let timer = 0;
    const gone = () => { clearTimeout(timer); el.remove(); if (!box.children.length && box.showPopover && box.matches(":popover-open")) box.hidePopover(); };
    const wait = () => { clearTimeout(timer); timer = setTimeout(gone, o.action || o.kind === "bad" ? 7000 : 4200); };
    el.addEventListener("mouseenter", () => clearTimeout(timer));
    el.addEventListener("mouseleave", wait);
    el.querySelector(".nx").addEventListener("click", gone);
    if (o.action) el.querySelector(".act").addEventListener("click", () => { gone(); o.onAction(); });
    box.appendChild(el);
    while (box.children.length > 3) box.firstChild.remove();
    wait();
  };
  const offline = () => navigator.onLine === false && (V3.notify({ kind: "info", title: t("v3_n_offline"), text: t("v3_n_offline_p") }), true);
  V3.saved = (text, more) => offline() || V3.notify(Object.assign({ kind: "saved", title: t("v3_n_saved"), text }, more));
  V3.submitted = (text, more) => offline() || V3.notify(Object.assign({ kind: "done", title: t("v3_n_submitted"), text }, more));
  V3.toast = (msg, bad) => V3.notify({ kind: bad ? "bad" : "done", title: msg });
  /* Older pages call showToast(message): reminders use the white style, confirmations the dark one. */
  const REMIND = ["login_required", "plan_ctx_hint", "coupon_need_code", "groups_name", "groups_premium_required", "groups_premium_expired", "groups_public_locked", "groups_route_need_ab", "premium_already_family", "premium_need_login", "route_dup_missing", "family_accept_mismatch", "family_no_plan", "family_seat_limit", "family_not_owner", "family_invite_cta"];
  showToast = (msg) => V3.notify({ kind: REMIND.some((k) => t(k) === msg) ? "info" : "saved", title: msg });

  /* Inline validation used by the v3 forms. */
  const problem = (f) => { const v = (f.value || "").trim(); return !v ? "v3_required" : f.type === "email" && !/^\S+@\S+\.\S+$/.test(v) ? "v3_bad_email" : ""; };
  const paintField = (f) => {
    const bad = problem(f);
    f.classList.toggle("is-bad", !!bad);
    f.setAttribute("aria-invalid", bad ? "true" : "false");
    let m = f.nextElementSibling;
    if (!m || !m.classList.contains("v3-err")) { m = document.createElement("p"); m.className = "v3-err"; f.after(m); }
    m.textContent = bad ? t(bad) : "";
    return bad;
  };
  const needed = (form) => [...form.querySelectorAll("[data-req]")];
  const formBar = (form, bad) => {
    let b = form.querySelector(":scope > .v3-formbar");
    if (bad == null) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("p"); b.className = "v3-formbar"; form.prepend(b); }
    b.classList.toggle("bad", bad > 0);
    b.innerHTML = `<i>${bad ? "!" : V3.icon.check}</i><span>${bad ? plural("v3_bar_bad", bad) : t("v3_bar_ok")}</span>`;
  };
  const watchForm = (e) => {
    const form = e.target.closest && e.target.closest("form");
    const all = form ? needed(form) : [];
    if (all.length < 2) return;
    if (form.dataset.tried && e.target.matches("[data-req]")) paintField(e.target);
    const bad = all.filter(problem).length;
    formBar(form, !bad ? 0 : form.dataset.tried ? bad : null);
  };
  document.addEventListener("input", watchForm);
  document.addEventListener("change", watchForm);
  document.addEventListener("reset", (e) => { delete e.target.dataset.tried; formBar(e.target, null); });

  /** Returns true when every required field is valid. */
  V3.validate = function (form) {
    const all = needed(form), bad = all.filter(paintField);
    form.dataset.tried = "1";
    if (all.length > 1) formBar(form, bad.length);
    if (bad.length) {
      V3.notify({ kind: "bad", title: t("v3_n_fail"), text: plural("v3_n_fail_p", bad.length), action: t("v3_n_review"), onAction: () => bad[0].focus() });
      bad[0].focus();
    }
    return !bad.length;
  };

  /** "Report this post?" confirmation. */
  V3.confirmReport = function (o, onYes) {
    const d = V3.modal("rep", `<header><i>${V3.icon.flag}</i><h2>${t("v3_rp_h")}</h2></header><p class="lead">${t(o.comment ? "v3_rp_c" : "v3_rp_p")}</p>
      <div class="sum"><p><span class="v3-pill">${esc(o.pill)}</span><span>${esc(o.meta)}</span></p><b>${esc(o.title)}</b></div>
      <footer><button type="button" class="no" data-x>${t("v3_cancel")}</button><button type="button" class="yes">${V3.icon.flag}<span class="full">${t("v3_report_post")}</span><span class="short">${t("v3_rp_short")}</span></button></footer>`);
    d.querySelector(".yes").addEventListener("click", () => { d.close(); onYes(); });
    d.querySelector(".no").focus();
  };

  document.addEventListener("click", (e) => {
    const v = e.target.closest("[data-v3-vote]");
    if (v) {
      e.preventDefault();
      const on = flip("tw_v3_votes", v.dataset.v3Vote);
      document.querySelectorAll(`[data-v3-vote="${CSS.escape(v.dataset.v3Vote)}"]`).forEach((b) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.querySelector("b").textContent = Number(b.dataset.base) + (on ? 1 : 0); });
      return;
    }
    const l = e.target.closest("[data-v3-like]");
    if (l) {
      const key = l.dataset.v3Like;
      const n = TW.toggleFeedLike(key, Number(l.dataset.likes) || 0);
      const on = !!((TW.getFeedSocial() || {})[key] || {}).liked;
      l.classList.toggle("on", on); l.setAttribute("aria-pressed", on); l.querySelector("b").textContent = n;
      return;
    }
    const s = e.target.closest("[data-v3-savepost]");
    if (s) { const on = flip("tw_v3_saved_posts", s.dataset.v3Savepost); s.classList.toggle("on", on); s.setAttribute("aria-pressed", on); }
  });

  /** The design's phone frame with the app's Explore screen inside. */
  V3.phoneHtml = function () {
    const card = (n, img, m, v, l) => `<div class="k" style="background-image:linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.15)),url('${IMG}${img}.webp')">${n}<em>♡${v}</em><small>${m}</small><span>Level ${l}</span></div>`;
    const tab = (k, i) => `<b>${twIcon(i)}${k}</b>`;
    return `<div class="f"><div class="s"><div class="t">9:41<i></i><span>●●●</span></div><div class="q"><img src="${IMG}logo-bird.webp" alt="" />Trails, peaks, parks</div>
      <div class="c"><b>For you</b><b>Explore</b><b>Incidents</b><b>Alerts</b></div><div class="l">${card("Dragon’s Back", "dragons-back", "8.5 km · 3h 30m · ↑320 m", 128, 2)}${card("Dragon’s Back", "dragons-back", "8.5 km · 3h 30m · ↑320 m", 128, 2)}${card("Lion Rock", "lion-rock", "4.5 km · 4h · Peak 495 m", 244, 3)}</div>
      <div class="n">${tab("Explore", "explore")}${tab("Map", "hikes")}${tab("Community", "friends")}${tab("You", "dashboard")}</div></div></div>`;
  };

  /* ---------- Cards ---------- */
  renderTrailCard = function (r, opts) {
    opts = opts || {};
    const a = V3.art(r);
    const href = TW.routeDetailHref ? TW.routeDetailHref(r, opts.inApp) : "rec-trail.html?id=" + encodeURIComponent(r.id);
    const title = esc(TW.tt(r, "title"));
    const saved = TW.isBookmarked && TW.isBookmarked(r.id);
    const planned = TW.isPlanned(r.id);
    const ec = opts.editor || (r.editorChoice && opts.showEditor);
    const meta = [ec ? t("v3_ec") : "", r.distance, r.duration, ec ? "" : TW.districtName(r.district)].filter((x) => x && x !== "—").map(esc).join(" · ");
    const votes = V3.votesHtml(r.id, a.votes || 0, true);
    return `<article class="v3-card trail-card" id="${esc(r.id)}">
      <a class="v3-card-img" href="${href}" tabindex="-1" aria-hidden="true"><img src="${esc(a.src)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${IMG}green-hills.webp'" /></a>
      ${opts.hideBookmark ? "" : `<button type="button" class="trail-bookmark bookmark-btn${saved ? " active" : ""}" data-trail="${esc(r.id)}" aria-pressed="${!!saved}" aria-label="${t("rec_bookmark")}">${twIcon("bookmarks")}</button>`}
      <div class="v3-card-body"><h3><a href="${href}">${title}</a></h3>
        <p class="v3-meta">${ec ? `<img src="${IMG}logo-bird.webp" alt="" class="v3-ec" />` : ""}${meta}</p>${votes}
        <p class="v3-desc">${esc(TW.tt(r, "desc"))}</p>
        ${opts.actions ? `<div class="trail-card-actions"><button type="button" class="btn ${planned ? "btn-secondary" : "btn-primary"} plan-btn" data-trail="${esc(r.id)}">${planned ? "✓ " + t("planned") : "+ " + t("mark_plan")}</button><button type="button" class="btn btn-secondary dup-btn" data-trail="${esc(r.id)}">${t("route_duplicate")}</button></div>` : ""}
      </div></article>`;
  };

  /** One-line trail row: search results and related routes. */
  V3.trailRow = function (r, opts) {
    const a = V3.art(r), href = TW.routeDetailHref ? TW.routeDetailHref(r) : "rec-trail.html?id=" + encodeURIComponent(r.id);
    const ec = opts && opts.isEditor && opts.isEditor(r);
    const meta = [ec ? t("v3_ec") : "", r.distance, r.duration, ec ? "" : TW.districtName(r.district)].filter((x) => x && x !== "—").map(esc).join(" · ");
    return `<article class="v3-res"><img src="${esc(a.src)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${IMG}green-hills.webp'" /><div><h3><a href="${href}">${esc(TW.tt(r, "title"))}</a></h3><p class="v3-meta">${meta}</p>${opts && opts.votes ? V3.votesHtml(r.id, a.votes || 0, true) : ""}</div></article>`;
  };

  renderRecordItem = function (r, detailHref) {
    const href = detailHref || (r.id ? (TW.recordDetailHref ? TW.recordDetailHref(r.id) : "user-route.html?id=" + encodeURIComponent(r.id)) : "#");
    const date = TW.getLang() === "zh" && r.dateZh ? r.dateZh : r.date;
    return `<article class="v3-card"><a class="v3-card-img" href="${href}" tabindex="-1" aria-hidden="true"><img src="${esc(TW.recordCoverSrc(r))}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${IMG}green-hills.webp'" /></a>
      <div class="v3-card-body"><h3><a href="${href}">${esc(TW.tt(r, "title"))}</a></h3><p class="v3-meta">${[r.distance, r.duration, r.user].filter(Boolean).map(esc).join(" · ")}</p>
      <p class="v3-small">${esc(date || "")}</p><p class="v3-desc">${esc(TW.tt(r, "snippet"))}</p></div></article>`;
  };

  /* Incident icons: exact vectors from the "Map pins" page of the Figma file. */
  const PIN = {
    waste: ['#F79009', '<svg viewBox="276 36 40 40" fill="none" aria-hidden="true"><rect x="289.062" y="51.0735" width="14.5639" height="17.1224" fill="currentColor"/><rect x="285.913" y="45.724" width="20.8618" height="3.34955" fill="currentColor"/><rect x="294.769" y="41.3745" width="3.14896" height="3.34955" fill="currentColor"/></svg>'],
    tree: ['#09804A', '<svg viewBox="356 36 40 40" fill="none" aria-hidden="true"><path d="M370.992 70.0915L372.912 58.6396L375.878 70.0915H370.992Z" fill="currentColor"/><path d="M371.759 48.1917L382.152 41.4872L385.407 53.6865L371.759 48.1917Z" fill="currentColor"/><path d="M369.379 54.6687L379.773 47.9643L383.028 60.1635L369.379 54.6687Z" fill="currentColor"/><path d="M366.82 60.9958L377.214 54.2913L380.469 66.4906L366.82 60.9958Z" fill="currentColor"/></svg>'],
    carcass: ['#C81414', '<svg viewBox="36 116 40 40" fill="none" aria-hidden="true"><circle cx="51.9745" cy="127.496" r="4.03487" fill="currentColor"/><circle cx="64.5035" cy="140.026" r="4.03487" fill="currentColor"/><circle cx="47.4965" cy="131.975" r="4.03487" fill="currentColor"/><circle cx="60.0255" cy="144.504" r="4.03487" fill="currentColor"/><rect x="52.3516" y="128.945" width="14.8483" height="5.48743" transform="rotate(45 52.3516 128.945)" fill="currentColor"/></svg>'],
    vandalism: ['#6945B6', '<svg viewBox="116 116 40 40" fill="none" aria-hidden="true"><rect x="129.427" y="131.56" width="11.753" height="16.9765" fill="currentColor"/><rect x="131.124" y="123.464" width="8.61883" height="6.7906" fill="currentColor"/><rect x="139.482" y="124.769" width="7.8353" height="3.13412" fill="currentColor"/></svg>'],
    suspicious: ['#F79009', '<svg viewBox="196 116 40 40" fill="none" aria-hidden="true"><circle cx="213.905" cy="132.66" r="11.4503" fill="currentColor"/><rect x="222.866" y="142.41" width="9.44647" height="2.40515" transform="rotate(45 222.866 142.41)" fill="currentColor"/><path d="M212.485 135.384V135.218C212.489 134.444 212.562 133.829 212.703 133.372C212.848 132.914 213.053 132.547 213.318 132.269C213.583 131.987 213.906 131.729 214.286 131.494C214.547 131.331 214.78 131.154 214.985 130.962C215.194 130.765 215.359 130.547 215.479 130.308C215.598 130.064 215.658 129.793 215.658 129.494C215.658 129.156 215.579 128.863 215.421 128.616C215.263 128.368 215.049 128.175 214.78 128.039C214.515 127.902 214.218 127.834 213.889 127.834C213.585 127.834 213.297 127.9 213.024 128.032C212.754 128.161 212.53 128.357 212.351 128.622C212.175 128.883 212.077 129.214 212.056 129.616H209.774C209.795 128.804 209.992 128.124 210.364 127.577C210.74 127.03 211.235 126.62 211.851 126.347C212.47 126.073 213.154 125.936 213.902 125.936C214.718 125.936 215.436 126.079 216.055 126.366C216.679 126.652 217.164 127.06 217.51 127.59C217.861 128.116 218.036 128.74 218.036 129.462C218.036 129.949 217.957 130.385 217.799 130.769C217.645 131.154 217.425 131.496 217.139 131.795C216.852 132.094 216.513 132.361 216.12 132.596C215.773 132.81 215.489 133.032 215.267 133.263C215.049 133.493 214.887 133.765 214.78 134.077C214.677 134.384 214.624 134.765 214.62 135.218V135.384H212.485ZM213.6 139.384C213.216 139.384 212.885 139.247 212.607 138.974C212.329 138.7 212.19 138.367 212.19 137.974C212.19 137.589 212.329 137.26 212.607 136.987C212.885 136.713 213.216 136.577 213.6 136.577C213.981 136.577 214.31 136.713 214.588 136.987C214.87 137.26 215.011 137.589 215.011 137.974C215.011 138.235 214.944 138.472 214.812 138.685C214.684 138.899 214.513 139.07 214.299 139.198C214.09 139.322 213.857 139.384 213.6 139.384Z" class="k"/></svg>'],
    river: ['#76CA3D', '<svg viewBox="276 116 40 40" fill="none" aria-hidden="true"><path d="M282.698 135.721C282.875 135.885 283.596 136.608 283.951 136.876C284.306 137.143 284.849 137.499 285.204 137.61C285.559 137.72 286.102 137.743 286.457 137.655C286.813 137.569 287.355 137.249 287.711 136.996C288.066 136.744 288.609 136.199 288.964 135.873C289.318 135.547 289.862 134.975 290.217 134.694C290.572 134.413 291.115 134.023 291.47 133.889C291.825 133.755 292.368 133.689 292.723 133.751C293.079 133.815 293.621 134.096 293.977 134.332C294.332 134.568 294.875 135.095 295.23 135.418C295.585 135.741 296.128 136.321 296.483 136.614C296.838 136.907 297.381 137.33 297.736 137.486C298.091 137.642 298.634 137.752 298.989 137.714C299.345 137.675 299.887 137.434 300.243 137.216C300.598 136.998 301.141 136.492 301.496 136.174C301.851 135.854 302.394 135.269 302.749 134.966C303.104 134.663 303.647 134.211 304.002 134.034C304.357 133.857 304.901 133.702 305.255 133.716C305.611 133.73 306.153 133.93 306.509 134.129C306.864 134.329 307.407 134.81 307.762 135.122C308.117 135.435 308.837 136.162 309.015 136.333" stroke-width="3" stroke="currentColor"/><path d="M282.698 128.497C282.875 128.661 283.596 129.384 283.951 129.652C284.306 129.92 284.849 130.275 285.204 130.386C285.559 130.497 286.102 130.519 286.457 130.432C286.813 130.345 287.355 130.026 287.711 129.773C288.066 129.521 288.609 128.976 288.964 128.649C289.318 128.323 289.862 127.751 290.217 127.47C290.572 127.189 291.115 126.799 291.47 126.666C291.825 126.532 292.368 126.465 292.723 126.528C293.079 126.591 293.621 126.872 293.977 127.108C294.332 127.344 294.875 127.871 295.23 128.195C295.585 128.518 296.128 129.098 296.483 129.391C296.838 129.684 297.381 130.107 297.736 130.262C298.091 130.418 298.634 130.529 298.989 130.49C299.345 130.452 299.887 130.21 300.243 129.992C300.598 129.774 301.141 129.269 301.496 128.95C301.851 128.631 302.394 128.046 302.749 127.742C303.104 127.44 303.647 126.987 304.002 126.81C304.357 126.633 304.901 126.479 305.255 126.493C305.611 126.506 306.153 126.706 306.509 126.906C306.864 127.105 307.407 127.587 307.762 127.899C308.117 128.211 308.837 128.938 309.015 129.11" stroke-width="3" stroke="currentColor"/><path d="M282.698 142.778C282.875 142.942 283.596 143.665 283.951 143.933C284.306 144.2 284.849 144.556 285.204 144.667C285.559 144.777 286.102 144.8 286.457 144.712C286.813 144.626 287.355 144.306 287.711 144.053C288.066 143.801 288.609 143.256 288.964 142.93C289.318 142.604 289.862 142.032 290.217 141.751C290.572 141.47 291.115 141.08 291.47 140.946C291.825 140.812 292.368 140.746 292.723 140.808C293.079 140.872 293.621 141.153 293.977 141.389C294.332 141.625 294.875 142.152 295.23 142.475C295.585 142.798 296.128 143.378 296.483 143.671C296.838 143.964 297.381 144.387 297.736 144.543C298.091 144.699 298.634 144.809 298.989 144.771C299.345 144.732 299.887 144.491 300.243 144.272C300.598 144.055 301.141 143.549 301.496 143.231C301.851 142.911 302.394 142.326 302.749 142.023C303.104 141.72 303.647 141.267 304.002 141.091C304.357 140.914 304.901 140.759 305.255 140.773C305.611 140.787 306.153 140.987 306.509 141.186C306.864 141.385 307.407 141.867 307.762 142.179C308.117 142.491 308.837 143.219 309.015 143.39" stroke-width="3" stroke="currentColor"/></svg>'],
    concrete: ['#475569', '<svg viewBox="356 116 40 40" fill="none" aria-hidden="true"><rect x="362.341" y="136.888" width="12.2927" height="7.5122" fill="currentColor"/><rect x="377.366" y="136.888" width="12.2927" height="7.5122" fill="currentColor"/><rect x="369.854" y="127.6" width="12.2927" height="7.5122" fill="currentColor"/></svg>'],
    marine: ['#294BB1', '<svg viewBox="36 196 40 40" fill="none" aria-hidden="true"><ellipse cx="59.8536" cy="216" rx="12.1464" ry="9.10977" fill="currentColor"/><path d="M50.8148 216L41.981 210.258V221.742L50.8148 216Z" fill="currentColor"/><rect x="63.4478" y="212.504" width="5.78564" height="1.54431" transform="rotate(45 63.4478 212.504)" class="k"/><rect x="67.5388" y="213.595" width="5.78564" height="1.54431" transform="rotate(135 67.5388 213.595)" class="k"/></svg>'],
    danger: ['#DF2020', '<svg viewBox="116 196 40 40" fill="none" aria-hidden="true"><path d="M136 203L148 224H124L136 203Z" fill="currentColor"/><rect x="134.8" y="209.8" width="2.4" height="8" class="k"/><circle cx="136" cy="221.1" r="1.5" class="k"/></svg>'],
    others: ['#F0A818', '<svg viewBox="196 196 40 40" fill="none" aria-hidden="true"><circle cx="216.796" cy="214.902" r="13.1427" fill="currentColor"/><rect x="215.596" y="207.8" width="2.4" height="8" class="k"/><circle cx="216.796" cy="219.1" r="1.5" class="k"/></svg>'],
  };
  const CAT = { waste: "#d98a1f", tree: "#c0392b", carcass: "#a32d2a", vandalism: "#a23bbd", suspicious: "#2f6fb0", river: "#2f6fb0", concrete: "#6b6a66", marine: "#1d7f98", danger: "#bb3532", others: "#6b6a66" };
  V3.cat = function (r) {
    const id = TW.normalizeReportCategory ? TW.normalizeReportCategory(r.category) : r.category;
    let label = t("cat_" + id);
    if (label === "cat_" + id) label = r.categoryLabel || r.category || "";
    const pin = PIN[id] || PIN.others;
    return { id, label, color: CAT[id] || CAT.others, pin: pin[0], icon: pin[1] };
  };
  renderReportItem = function (r, detailHref) {
    const c = V3.cat(r);
    const href = detailHref || "incident-detail.html?id=" + encodeURIComponent(r.id || r.sourceId || "");
    const who = TW.getLang() === "zh" ? r.reporterZh || r.reporter : r.reporter || r.reporterZh;
    return `<article class="v3-card"><a class="v3-card-img" href="${href}" tabindex="-1" aria-hidden="true"><img src="${esc(r.image || IMG + "lake.webp")}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${IMG}lake.webp'" /><span class="v3-cat-ic" style="color:${c.pin}">${c.icon}</span></a>
      <div class="v3-card-body"><p class="v3-cat" style="color:${c.color}">${esc(c.label)}</p><h3><a href="${href}">${esc(TW.tt(r, "title"))}</a></h3>
      <p class="v3-meta">${[who, String(r.date || "").split(" ")[0], statusLabel(r.status)].filter(Boolean).map(esc).join(" · ")}</p><p class="v3-desc">${esc(TW.tt(r, "desc"))}</p></div></article>`;
  };

  /* Badges: "Flat Material Google Style" artwork, laid out as the Web UI v3 Badges frame.
     Figma draws six groups; incident, volunteer, photos and donation are ours, in the same style. */
  const BADGE_ART = { peaks: "geographical", waterfalls: "geographical", reservoir: "geographical", ancient: "geographical", distance: "distance", four_trails: "long-trails", overseas: "overseas", group_org: "hike-host", env_care: "env-care", incidents: "incident", volunteer: "volunteer", photos: "photos", donation: "donation" };
  const BADGE_GROUPS = [["geo", ["peaks", "waterfalls", "reservoir", "ancient"]], ["dist", ["distance"]], ["four", ["four_trails"]], ["over", ["overseas"]], ["host", ["group_org"]], ["inc", ["incidents"]], ["vol", ["volunteer"]], ["photo", ["photos"]], ["don", ["donation"]], ["env", ["env_care"]]];
  const MOUNTAIN = '<svg viewBox="346 358 48 48" fill="currentColor" aria-hidden="true"><path d="M359.5 389 366 378.5 370.2 384 373.4 379.6 380.5 389H359.5Z"/><circle cx="375.2" cy="376.2" r="2"/></svg>';
  const STAR = '<svg class="star" viewBox="428 347 18 17" aria-hidden="true"><path d="M437 349 438.975 353.282 443.657 353.837 440.196 357.038 441.114 361.663 437 359.36 432.886 361.663 433.804 357.038 430.343 353.837 435.025 353.282 437 349Z"/></svg>';
  V3.badgeArt = function (b) {
    const src = b.image || (BADGE_ART[b.seriesId] ? IMG + "badge-" + BADGE_ART[b.seriesId] + ".webp" : "");
    return src ? `<span class="v3-bart"><img src="${esc(src)}" alt="" /></span>` : `<span class="v3-bart disc" style="background:#108070">${MOUNTAIN}</span>`;
  };
  TW.badgeIconHtml = V3.badgeArt;
  TW.renderSelectedBadgeCard = function (wrap, nameEl) {
    const b = nameEl && TW.resolveDashboardBadge(TW.getSelectedBadgeId());
    if (b) nameEl.innerHTML = V3.badgeArt(b) + esc(b.name);
  };
  TW.renderProfileBadgeGrid = function (el, onSelect, opts) {
    if (!el) return;
    el._badgeOpts = opts || el._badgeOpts || {};
    el._badgeOnSelect = onSelect;
    const tab = el.dataset.tab === "progress" ? "progress" : "earned";
    const series = [].concat(...TW.getDashboardBadges().categories.map((c) => c.series));
    const cur = TW.resolveDashboardBadge(TW.getSelectedBadgeId());
    const known = [].concat(...BADGE_GROUPS.map((g) => g[1]));
    const groups = BADGE_GROUPS.map(([k, ids]) => ({ name: t("v3_bg_" + k), sub: k === "geo" ? t("v3_bg_geo_p") : "", list: series.filter((s) => ids.includes(s.id)) }))
      .concat(series.filter((s) => !known.includes(s.id)).map((s) => ({ name: s.name, sub: "", list: [s] })));
    const card = (b) => {
      const key = "v3_bd_" + b.seriesId;
      let text = t(key);
      if (text === key) text = b.seriesName;
      text = esc(text.replace("{n}", Number(b.total).toLocaleString("en-HK")).replace("{name}", b.name));
      const inner = `${V3.badgeArt(b)}<b>${esc(b.name)}</b><small>${text}</small>`;
      if (tab === "earned") {
        const on = !!cur && cur.id === b.id;
        return `<button type="button" class="v3-badge${on ? " on" : ""}" data-id="${esc(b.id)}" aria-pressed="${on}">${STAR}${inner}</button>`;
      }
      const km = b.seriesId === "distance" || b.seriesId === "four_trails" ? " km" : "";
      const n = (v) => Number(v).toLocaleString("en-HK");
      return `<div class="v3-badge">${inner}${b.hold ? `<em>${t("badge_hold")}</em>` : b.showProgress ? `<i><u style="width:${Math.round((b.progress / b.total) * 100)}%"></u></i><span class="n">${n(b.progress)}/${n(b.total)}${km}</span>` : ""}</div>`;
    };
    el.innerHTML = `<p class="lede">${t(tab === "earned" ? "v3_bd_earned_p" : "v3_bd_prog_p")}</p>
      <div class="v3-btabs">${[["earned", "v3_bd_earned"], ["progress", "v3_bd_prog"]].map(([k, w]) => `<button type="button" data-btab="${k}" class="${k === tab ? "on" : ""}" aria-pressed="${k === tab}">${t(w)}</button>`).join("")}</div>` +
      groups.map((g) => {
        const items = [].concat(...g.list.map((s) => s.badges)).filter((b) => (b.locked || b.hold) === (tab === "progress"));
        return items.length ? `<h3>${esc(g.name)}</h3>${g.sub ? `<p class="v3-small">${esc(g.sub)}</p>` : ""}<div class="v3-badges">${items.map(card).join("")}</div>` : "";
      }).join("");
    el.onclick = (e) => {
      const tb = e.target.closest("[data-btab]"), b = e.target.closest("button[data-id]");
      if (!tb && !b) return;
      if (tb) el.dataset.tab = tb.dataset.btab;
      else {
        TW.setSelectedBadgeId(b.dataset.id);
        if (typeof onSelect === "function") onSelect(b.dataset.id);
        ["selectedBadge", "settingsBadge"].forEach((id) => TW.renderSelectedBadgeCard(null, document.getElementById(id)));
      }
      TW.renderProfileBadgeGrid(el, onSelect, el._badgeOpts);
      el.querySelector(tb ? `[data-btab="${tb.dataset.btab}"]` : `[data-id="${b.dataset.id}"]`).focus({ preventScroll: true });
    };
  };

  const HUES = ["#dcefe9", "#f6e3d3", "#dfe5f2", "#e6efd6", "#efe3f1"];
  function letter(p, solid) {
    const n = String(p.user || "T").trim();
    if (solid) return `<span class="v3-ava solid">${esc(solid)}</span>`;
    return `<span class="v3-ava" style="background:${HUES[n.charCodeAt(0) % HUES.length]}">${esc(n.charAt(0).toUpperCase())}</span>`;
  }
  /** Route line drawn on the Figma map artwork, for posts. */
  V3.routeArt = function (path) {
    const lat = path.map((p) => +p[0]), lng = path.map((p) => +p[1]), k = Math.cos((lat[0] * Math.PI) / 180);
    const w = (Math.max(...lng) - Math.min(...lng)) * k || 1e-6, h = Math.max(...lat) - Math.min(...lat) || 1e-6;
    const s = Math.min(320 / w, 110 / h), ox = 200 - (w * s) / 2, oy = 80 + (h * s) / 2;
    const P = path.map((p, i) => [ox + (lng[i] - Math.min(...lng)) * k * s, oy - (lat[i] - Math.min(...lat)) * s]);
    const dot = (p, c) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;
    return `<img src="${IMG}topo-map.webp" alt="" /><svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><polyline points="${P.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="#0f806e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${dot(P[0], "#0f806e")}${dot(P[P.length >> 1], "#3f63a0")}${dot(P[P.length - 1], "#c0392b")}</svg>`;
  };
  renderFeedCard = function (p) {
    const key = TW.feedPostKey(p);
    const title = TW.tt(p, "title"), body = TW.tt(p, "body"), time = TW.tt(p, "time") || p.time || "";
    const official = TW.isFeedOfficial ? TW.isFeedOfficial(p) : !!p.pinned;
    const ad = !official && (p.type === "promo" || p.type === "ad" || p.channel === "ad");
    const liked = !!((TW.getFeedSocial() || {})[key] || {}).liked;
    const saved = V3.savedPosts().indexOf(key) >= 0;
    const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${IMG}green-hills.webp'" />` : "";
    const route = p.type === "route" && p.routeId ? (TW.trails || []).find((x) => x.id === p.routeId) : null;
    const href = p.type === "record" && p.recordId ? (TW.recordDetailHref ? TW.recordDetailHref(p.recordId) : "user-route.html?id=" + encodeURIComponent(p.recordId))
      : p.type === "incident" ? "explore.html?tab=incidents" : route ? TW.routeDetailHref(route) : p.type === "group" ? "group-hikes.html" : p.url || "";
    const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
    const link = (inner, cls) => (href ? `<a class="${cls}" href="${esc(href)}"${ext}>${inner}</a>` : `<div class="${cls}">${inner}</div>`);
    const actions = `<div class="v3-post-act"><button type="button" class="v3-votes${liked ? " on" : ""}" data-v3-like="${esc(key)}" data-likes="${p.likes || 0}" aria-pressed="${liked}" aria-label="${t("v3_votes")}">${V3.icon.heart}<b>${(p.likes || 0) + (liked ? 1 : 0)}</b></button><button type="button" class="v3-savep${saved ? " on" : ""}" data-v3-savepost="${esc(key)}" aria-pressed="${saved}" aria-label="${t("v3_save")}">${V3.icon.save}</button></div>`;
    const head = (ava, name, pill, cls, extra) => `<header>${ava}<div><strong>${name}</strong><span>${[time, extra].filter(Boolean).map(esc).join(" · ")}</span></div>${pill ? `<em class="${cls || ""}">${esc(pill)}</em>` : ""}</header>`;
    if (p.type === "record") {
      const rec = (TW.records || []).find((x) => x.id === p.recordId) || {};
      const path = p.path || rec.path;
      const hm = /^(\d+):(\d+)/.exec(p.duration || ""), km = parseFloat(p.distance);
      const dur = hm ? (TW.getLang() === "zh" ? `${+hm[1]} 小時 ${+hm[2]} 分` : `${+hm[1]}h ${hm[2]}m`) : p.duration;
      const cells = [[p.distance, "v3_distance"], [dur, "v3_duration"], [p.elev || p.elevation || rec.elev, "v3_gain"], [hm && km ? V3.pace(km / (+hm[1] + +hm[2] / 60)).replace(" /km", "") : p.pace, "v3_pace"]].filter((c) => c[0]);
      return `<article class="v3-post is-inset" data-feed-key="${esc(key)}">${head(letter(p, String(p.user || "T").charAt(0)), esc(p.user) + " " + t("v3_completed"), t("v3_track"), "", title)}
        ${link(path ? V3.routeArt(path) : img || `<img src="${IMG}topo-map.webp" alt="" />`, "v3-post-img is-map")}${cells.length ? `<div class="v3-cells">${cells.map((c) => `<div><b>${esc(c[0])}</b><span>${t(c[1])}</span></div>`).join("")}</div>` : ""}${actions}</article>`;
    }
    if (p.type === "badge") {
      return `<article class="v3-post is-inset" data-feed-key="${esc(key)}">${head(letter(p, String(p.user || "T").charAt(0)), esc(p.user) + " " + t("v3_unlocked"), t("v3_badge_ach"), "y")}
        <a class="v3-post-badge" href="profile.html#badges">${V3.badgeArt({ seriesId: p.badgeSeries })}<span><b>${esc(title)}</b><small>${esc(body)}</small></span></a><p class="v3-small">${esc(t("v3_cheered").replace("{n}", (p.likes || 0) + (liked ? 1 : 0)))}</p>${actions}</article>`;
    }
    if (p.type === "group") {
      return `<article class="v3-post is-inset" data-feed-key="${esc(key)}">${head(letter(p, String(p.user || "T").charAt(0)), esc(p.user) + " " + t("v3_joined_gh"), t("v3_group_hikes"), "g")}
        ${link(`${img}<span><b>${esc(title || body)}</b><small>${esc(title ? body : "")}</small></span>${V3.icon.right}`, "v3-post-row")}<p class="v3-small">${t("v3_gh_hint")}</p>${actions}</article>`;
    }
    if (official || ad) {
      return `<article class="v3-post is-inset${official ? " is-official" : ""}" data-feed-key="${esc(key)}">${head(official ? letter(p, "TW") : letter(p), esc(p.user || "TrailWatch") + (official ? ' <i class="v3-tick" aria-hidden="true">✓</i>' : ""), t(official ? "v3_official" : "v3_sponsored"), official ? "g" : "")}
        ${img ? link(img, "v3-post-img") : ""}${title ? `<h3>${href ? `<a href="${esc(href)}"${ext}>${esc(title)}</a>` : esc(title)}</h3>` : ""}<p>${esc(body)}</p>${actions}</article>`;
    }
    return `<article class="v3-post" data-feed-key="${esc(key)}">${head(letter(p), esc(p.user), "")}${img ? link(img, "v3-post-img") : ""}<p>${title ? `<b>${esc(title)}</b> ` : ""}${esc(body)}</p>${actions}</article>`;
  };

  TW.renderArticleCard = function (a, opts) {
    const zh = TW.getLang() === "zh";
    const title = zh ? a.titleZh || a.title : a.title;
    const url = "article.html?id=" + encodeURIComponent(a.id);
    const cat = (TW.articleCategories || []).find((c) => c.id === a.category);
    const head = `<a class="v3-art-img" href="${esc(url)}" tabindex="-1" aria-hidden="true"><img src="${esc(a.image || IMG + "lake.webp")}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${IMG}lake.webp'" /></a>`;
    const h = `<h3><a href="${esc(url)}">${esc(title)}</a></h3>`;
    const c = `<p class="v3-meta">${esc(cat ? t(cat.labelKey) : "")}</p>`;
    return opts && opts.compact ? `<article class="v3-art">${head}${c}${h}</article>` : `<article class="v3-art-row">${head}<div>${h}<p class="v3-small">${[a.date, cat && t(cat.labelKey)].filter(Boolean).map(esc).join(" · ")}</p></div></article>`;
  };

  /* Elevation chart: mint panel, smooth green line, start / peak / end dots. */
  TW.elevChartHtml = function (o) {
    o = o || {};
    let s = (Array.isArray(o.elevProfile) ? o.elevProfile : []).map(Number).filter((v) => !isNaN(v));
    if (s.length < 2) {
      const hi = isNaN(+o.elevMax) ? 180 : +o.elevMax, lo = isNaN(+o.elevMin) ? hi * 0.35 : +o.elevMin;
      s = Array.from({ length: 37 }, (_, i) => { const k = i / 36; return lo + (hi - lo) * Math.max(0, Math.min(1, Math.sin(k * Math.PI) * 0.72 + Math.sin(k * Math.PI * 2.4) * 0.18 + k * 0.1)); });
    }
    if (s.length > 60) { const n = s.length; s = Array.from({ length: 60 }, (_, i) => s[Math.round((i * (n - 1)) / 59)]); }
    const mn = Math.min(...s), mx = Math.max(...s), sp = Math.max(1, mx - mn);
    const P = s.map((v, i) => [2 + (i / (s.length - 1)) * 96, 78 - ((v - mn) / sp) * 56]);
    let d = `M${P[0][0]},${P[0][1]}`;
    for (let i = 1; i < P.length; i++) { const m = (P[i - 1][0] + P[i][0]) / 2; d += ` C${m},${P[i - 1][1]} ${m},${P[i][1]} ${P[i][0]},${P[i][1]}`; }
    const dot = (p, c) => `<i style="left:${p[0]}%;top:${p[1]}%;background:${c}"></i>`;
    const pace = o.showPace !== false && +o.paceKmh > 0 ? `<path d="M2,56 L98,56" fill="none" stroke="#f5a623" stroke-width="2" stroke-dasharray="6 5" vector-effect="non-scaling-stroke"/>` : "";
    return `<div class="v3-elev" role="img" aria-label="${t("v3_elev")}: ${Math.round(mn)}–${Math.round(mx)} m"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="v3g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f806e" stop-opacity=".32"/><stop offset="1" stop-color="#0f806e" stop-opacity=".08"/></linearGradient></defs><path d="M0,30H100M0,54H100M0,78H100" stroke="#d9e8e3" vector-effect="non-scaling-stroke"/><path d="${d} L98,100 L2,100Z" fill="url(#v3g)"/><path d="${d}" fill="none" stroke="#0f806e" stroke-width="2.5" vector-effect="non-scaling-stroke"/>${pace}</svg>${dot(P[0], "#0f806e")}${dot(P[s.indexOf(mx)], "#3f63a0")}${dot(P[P.length - 1], "#c0392b")}</div>`;
  };

  /** v3 elevation: same lookup as app.js, but keeps the profile so it can be charted. */
  TW.fetchPathElevation = function (path, cb) {
    const pts = TW.samplePathForElevation(path, 40);
    if (!pts.length) return cb(null);
    const col = (i) => pts.map((p) => Number(p[i]).toFixed(5)).join(",");
    fetch(`https://api.open-meteo.com/v1/elevation?latitude=${col(0)}&longitude=${col(1)}`)
      .then((r) => r.json())
      .then((d) => {
        const e = (d && d.elevation) || [];
        if (e.length < 2) return cb(null);
        let gain = 0, loss = 0;
        for (let i = 1; i < e.length; i++) { const x = e[i] - e[i - 1]; if (x > 0) gain += x; else loss -= x; }
        cb({ gain: Math.round(gain), loss: Math.round(loss), profile: e });
      })
      .catch(() => cb(null));
  };

  /** Photo buttons + viewer. A photo is an address, or { src, caption, by, date, at, sub }. Extra photos past `max` collapse into "8+". */
  V3.photos = function (el, photos, max, info) {
    info = info || {};
    const list = photos.map((p) => Object.assign({ by: info.by, date: info.date, at: info.at }, typeof p === "string" ? { src: p } : p));
    const more = list.length - max;
    const fall = `onerror="this.onerror=null;this.src='${IMG}green-hills.webp'"`;
    const who = (p) => (p.by ? `<span class="who"><i>${esc(String(p.by).charAt(0).toUpperCase())}</i><b>${esc(p.by)}</b>${p.date ? `<small>${esc(p.date)}</small>` : ""}</span>` : "");
    el.innerHTML = list.slice(0, max).map((p, i) => {
      const btn = `<button type="button" data-i="${i}" aria-label="${esc(p.caption || t("v3_photos") + " " + (i + 1))}"><img src="${esc(p.src)}" alt="" loading="lazy" ${fall} />${!info.below && (p.caption || p.by) ? `<span class="cap">${p.caption ? `<span>${esc(p.caption)}</span>` : ""}${who(p)}</span>` : ""}${more > 0 && i === max - 1 ? `<em>${more}+</em>` : ""}</button>`;
      return info.below ? `<figure>${btn}${p.caption ? `<figcaption>${esc(p.caption)}<small>${esc(p.sub || "")}</small></figcaption>` : ""}</figure>` : btn;
    }).join("");
    let d, at = 0, zoom = 100, map, pin;
    function build() {
      d = document.createElement("dialog");
      d.className = "v3-light";
      d.setAttribute("aria-label", info.title || t("v3_photos"));
      d.innerHTML = `<div class="stage"><header><b>${esc(info.title || "")}</b><span class="n"></span><button type="button" class="fs" aria-label="${t("v3_fullscreen")}" aria-pressed="false">${V3.icon.expand}</button><button type="button" class="x" aria-label="${t("v3_close")}">${V3.icon.close}</button></header>
        <div class="pic"><img alt="" ${fall} /></div><button type="button" class="p" aria-label="${t("v3_prev")}">${V3.icon.left}</button><button type="button" class="nx" aria-label="${t("v3_next")}">${V3.icon.right}</button>
        <div class="thumbs">${list.length > 1 ? list.map((p, i) => `<button type="button" data-t="${i}" aria-label="${t("v3_photos")} ${i + 1}"><img src="${esc(p.src)}" alt="" loading="lazy" ${fall} /></button>`).join("") : ""}</div>
        <div class="zoom"><button type="button" data-z="-25" aria-label="${t("v3_zoom_out")}">${V3.icon.minus}</button><span aria-live="polite">100%</span><button type="button" data-z="25" aria-label="${t("v3_zoom_in")}">${V3.icon.plus}</button></div></div>
        <aside><h2></h2><div class="by"></div><div class="map" role="img" aria-label="${t("v3_photo_place")}"></div></aside>`;
      document.body.appendChild(d);
      d.querySelectorAll(".p,.nx").forEach((b) => (b.hidden = list.length < 2));
      d.addEventListener("click", (e) => {
        const th = e.target.closest("[data-t]"), z = e.target.closest("[data-z]");
        if (e.target.closest(".x")) { if (d.classList.contains("full")) full(false); else d.close(); }
        else if (e.target.closest(".p")) show(at - 1);
        else if (e.target.closest(".nx")) show(at + 1);
        else if (e.target.closest(".fs")) full(true);
        else if (th) show(+th.dataset.t);
        else if (z) setZoom(zoom + +z.dataset.z);
      });
      d.addEventListener("cancel", (e) => { if (d.classList.contains("full")) { e.preventDefault(); full(false); } });
      d.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
    }
    const setZoom = (n) => { zoom = Math.max(100, Math.min(300, n)); d.querySelector(".pic img").style.cssText = zoom > 100 ? `width:${zoom}%;height:${zoom}%;max-width:none` : ""; d.querySelector(".zoom span").textContent = zoom + "%"; };
    const full = (on) => { d.classList.toggle("full", on); d.querySelector(".fs").setAttribute("aria-pressed", on); setZoom(100); };
    function show(i) {
      at = (i + list.length) % list.length;
      const p = list[at];
      d.querySelector(".pic img").src = p.src;
      d.querySelector("header .n").textContent = at + 1 + " / " + list.length;
      d.querySelector("aside h2").textContent = p.caption || info.title || "";
      d.querySelector("aside .by").innerHTML = who(p);
      d.querySelectorAll("[data-t]").forEach((b, k) => { b.classList.toggle("on", k === at); if (k === at) b.scrollIntoView({ block: "nearest", inline: "nearest" }); });
      setZoom(100);
      const box = d.querySelector(".map"), ll = p.at && isFinite(p.at[0]) && isFinite(p.at[1]) ? p.at : null;
      box.hidden = !ll || typeof L === "undefined";
      if (box.hidden) return;
      if (!map) { map = L.map(box, { zoomControl: false, scrollWheelZoom: false }).setView(ll, 14); TW.addMapTiles(map); pin = L.circleMarker(ll, { radius: 7, color: "#fff", weight: 3, fillColor: "#0f806e", fillOpacity: 1 }).addTo(map); }
      map.invalidateSize(); map.setView(ll, 14); pin.setLatLng(ll);
    }
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (!b) return; if (!d) build(); full(false); d.showModal(); show(Number(b.dataset.i)); });
  };

  /** Shrinks a chosen photo to a data URL small enough for browser storage. */
  V3.readPhoto = function (file, cb) {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      cb(c.toDataURL("image/jpeg", 0.75));
    };
    img.onerror = () => cb(null);
    img.src = URL.createObjectURL(file);
  };

  const fileName = (name) => name.trim().replace(/['’]/g, "").replace(/[^\w\u4e00-\u9fff-]+/g, "-").replace(/^-+|-+$/g, "") + ".gpx";
  /** GPX 1.1 text. `more`: { marks: [{ type, lat, lng, name }], gain, loss } */
  V3.gpx = function (name, path, pois, more) {
    more = more || {};
    const at = (a, b) => `lat="${Number(a).toFixed(6)}" lon="${Number(b).toFixed(6)}"`;
    const wpt = (p, nm, type) => `<wpt ${at(p.lat, p.lng)}><name>${esc(nm)}</name><type>${type}</type></wpt>`;
    const text = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="TrailWatch" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${esc(name)}</name>${more.gain != null ? `<desc>Elevation gain ${more.gain} m, loss ${more.loss || 0} m</desc>` : ""}</metadata>
${(more.marks || []).map((p) => wpt(p, p.name, p.type)).concat((pois || []).map((p) => wpt(p, p.label, "poi"))).join("\n")}
<trk><name>${esc(name)}</name><trkseg>
${path.map((p) => `<trkpt ${at(p[0], p[1])}></trkpt>`).join("\n")}
</trkseg></trk>
</gpx>`;
    return { text, file: fileName(name), kb: Math.max(0.1, new Blob([text]).size / 1024) };
  };
  V3.downloadGpx = function (name, path, pois, more) {
    const g = V3.gpx(name, path, pois, more);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([g.text], { type: "application/gpx+xml" }));
    a.download = g.file;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  V3.share = function (title) {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) return navigator.share({ title, url: location.href }).catch(() => {});
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(() => showToast(t("v3_copied")), () => showToast(location.href));
    else showToast(location.href);
  };

  /** Track-record layout, shared by user-route.html and hike-detail.html. */
  V3.trackRecord = function (root, r) {
    const tile = (l, v, s) => `<div><span>${t(l)}</span><b>${esc(v || "—")}</b>${s ? `<small>${esc(s)}</small>` : ""}</div>`;
    const km = parseFloat(r.dist);
    root.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb">${r.crumbs.map((c) => (c[0] ? `<a href="${c[0]}">${esc(c[1])}</a><span>/</span>` : `<span>${esc(c[1])}</span>`)).join("")}</nav>
      <div class="v3-dhead"><div><h1 class="page-title" style="margin:0 0 4px">${esc(r.title)}</h1><p class="v3-small" style="margin:0">${r.meta.filter(Boolean).map(esc).join("&ensp;·&ensp;")}</p></div>
        <div class="acts">${r.id ? `<button type="button" class="v3-ghost bookmark-btn${TW.isBookmarked(r.id) ? " active" : ""}" data-trail="${esc(r.id)}" aria-pressed="${TW.isBookmarked(r.id)}">${t("v3_save")}</button><button type="button" class="v3-ghost dup-btn" data-trail="${esc(r.id)}">${t("v3_dup")}</button>` : ""}<button type="button" class="v3-ghost" id="trShare">${V3.icon.up}${t("v3_share")}</button><button type="button" class="v3-ghost on" id="trGpx">${V3.icon.down}${t("v3_export_gpx")}</button></div></div>
      <div class="v3-mapbox v3-trackmap"><p class="v3-mapnote"><i></i>${t("v3_gps_track")}${r.from && r.to ? ` · ${esc(r.from)} → ${esc(r.to)}` : ""}</p><div id="recMap"></div></div>
      <div class="v3-tiles big v3-tr">${tile("v3_distance", r.dist, t("v3_gps_rec"))}${tile("v3_total_time", r.time, r.timeSub)}${tile("v3_gain", r.gain, r.gainSub)}${tile("v3_avg_pace", r.pace, r.paceSub)}</div>
      <section class="v3-panel v3-block"><div class="v3-headrow"><h2>${t("v3_elev_pace")}</h2><p class="v3-legend"><span><i style="background:#0f806e"></i>${t("v3_elev")}${r.gain ? ` (${esc(r.gain)} ${t("v3_gain_word")}${r.elev.elevMax ? ` · ${t("v3_max_word")} ${esc(r.elev.elevMax)} m` : ""})` : ""}</span>${r.elev.paceKmh ? `<span><i style="background:#f5a623"></i>${t("v3_avg_pace")} ${esc(r.pace)}</span>` : ""}</p></div>${TW.elevChartHtml(r.elev)}<p class="v3-elev-x"><span>0 km${r.from ? " · " + esc(r.from) : ""}</span><span>${km ? (km / 2).toFixed(1) + " km" : ""}</span><span>${km ? km.toFixed(1) + " km" : ""}${r.to ? " · " + esc(r.to) : ""}</span></p></section>
      ${r.photos.length ? `<section class="v3-panel v3-block"><div class="v3-headrow"><h2>${t("v3_hike_photos")} (${r.photos.length})</h2>${r.photos.some((p) => p && p.caption) ? `<p class="v3-small" style="margin:0">${t("v3_geo_photos")}</p>` : ""}</div><div class="v3-strip" id="photoGrid"></div></section>` : ""}
      ${r.notes || r.tags ? `<section class="v3-panel v3-block"><h2>${t("v3_notes_tags")}</h2>${r.notes ? `<p class="v3-desc" style="margin:0 0 10px">${esc(r.notes)}</p>` : ""}${r.tags || ""}</section>` : ""}
      <section class="v3-panel v3-block record-footprint"><h2 style="margin-bottom:4px">${t("footprint_on_record")}</h2><p class="v3-small" style="margin:0 0 14px">${t("footprint_on_record_sub")}</p><div class="footprint-wrap"><div class="footprint-map" id="recordFootprintMap"></div><div class="footprint-gate" id="recordFootprintGate"></div></div></section>`;
    if (r.photos.length) V3.photos(document.getElementById("photoGrid"), r.photos, 4, { title: r.title, by: r.by, date: r.date, at: r.path[r.path.length >> 1], below: true });
    const map = L.map("recMap", { scrollWheelZoom: false }).setView(r.path[0], 13);
    TW.addMapTiles(map);
    V3.drawRoute(map, r.path);
    document.getElementById("trShare").addEventListener("click", () => V3.share(r.title));
    document.getElementById("trGpx").addEventListener("click", () => V3.downloadGpx(r.title, r.path));
    if (TW.mountFootprintMap) TW.mountFootprintMap(document.getElementById("recordFootprintMap"), { gateEl: document.getElementById("recordFootprintGate"), highlightId: r.id, currentPath: r.path, premiumHref: "premium.html" });
  };
  V3.pace = (kmh) => { if (!(kmh > 0)) return ""; const s = Math.round(3600 / kmh); return Math.floor(s / 60) + "'" + String(s % 60).padStart(2, "0") + '" /km'; };

  /** Route line + round start / end pins in the v3 colours. */
  V3.drawRoute = function (map, path) {
    if (!path || path.length < 2) return null;
    const line = L.polyline(path, { color: "#0f806e", weight: 6 }).addTo(map);
    const pin = (p, c) => L.circleMarker(p, { radius: 9, color: "#fff", weight: 4, fillColor: c, fillOpacity: 1 }).addTo(map);
    pin(path[0], "#0f806e"); pin(path[path.length - 1], "#c0392b");
    map.fitBounds(line.getBounds().pad(0.2));
    return line;
  };
})();
