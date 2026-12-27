// All page copy. {name} is replaced with "name" from site.config.json.
export const content = {
ka: {
  lang: 'ka', other: 'en', otherLabel: 'English', otherShort: 'EN',
  title: '{name}: მხარდაჭერა, ვიზიტები და ინვოისები ერთ სისტემაში',
  desc: 'თიქეთები, კლიენტის პორტალი, ვიზიტები, CRM, ფინანსები და HR ერთ სისტემაში, ქართულად და ინგლისურად.',
  skip: 'კონტენტზე გადასვლა', menu: 'მენიუ',
  nav: [['#screens','ფუნქციები'],['#portals','პორტალები'],['#modules','მოდულები'],['#control','მართვა'],['updates/','განახლებები']],
  cta: 'დაგვიკავშირდით',
  h1: 'კლიენტის წერილიდან გადახდილ ინვოისამდე, ერთ სისტემაში',
  lead: '{name} აერთიანებს თიქეთებს, ვიზიტებს, ჩატსა და ფინანსებს. კლიენტი ხედავს, რა ხდება მის მოთხოვნაზე, გუნდი კი იმას, რაც გასაკეთებელია.',
  see: 'ნახეთ ეკრანები',
  demo: {
    title: 'ერთი თიქეთი ორი მხრიდან', hint: 'აირჩიეთ ეტაპი და ნახეთ, რას ხედავს ამ დროს თითოეული მხარე.',
    client: 'კლიენტი ხედავს', staff: 'გუნდი ხედავს', subject: 'მეორე სართულზე Wi-Fi წყდება',
    clientWho: 'სასტუმრო „ვერანდა“', status: 'სტატუსი', assignee: 'პასუხისმგებელი', priority: 'პრიორიტეტი', high: 'მაღალი', none: 'დაუნიშნავი', who: 'ლევან ჯაფარიძე',
    steps: ['კლიენტი წერს','გუნდი პასუხობს','ვიზიტი ინიშნება','სამუშაო სრულდება','ინვოისი იხდება'],
    statuses: ['ღია','მუშავდება','მუშავდება','დახურული','დახურული'],
    clientLog: [['me','12:13','დილიდან ინტერნეტი წყდება და სტუმრები გვიჩივიან. შეგიძლიათ ნახოთ?'],['them','13:03','ვხედავ, წვდომის წერტილი არასტაბილურია. დღეს მოვალ და ადგილზე შევამოწმებ.'],['event','14:35','ლევანი გზაშია, მოვა დაახლოებით 15:00-ზე'],['event','16:10','სამუშაო დასრულდა, თქვენ ხელი მოაწერეთ'],['event','18:20','ინვოისი გადახდილია ბარათით']],
    staffLog: [['event','12:13','ახალი თიქეთი ელფოსტიდან, SLA ათვლა დაიწყო'],['note','12:50','შიდა შენიშვნა: ეს წერტილი მარტშიც გაითიშა, სათადარიგო წაიღე'],['event','14:35','ვიზიტი 15:00, მარშრუტი რუკაზეა'],['event','16:10','ფოტოები, ჩეკლისტი და კლიენტის ხელმოწერა მიმაგრებულია'],['event','18:20','ჩარიცხვა ინვოისს მიება, გარიგება მოგებულია']],
    noteTag: 'კლიენტი ვერ ხედავს'
  },
  screensTitle: 'რას აკეთებს', screensLead: 'ეკრანები თავად პროდუქტიდანაა. კომპანიები და სახელები გამოგონილია.',
  screens: [
    ['ticket','თიქეთები','წერილი, პორტალი, API ან ვებჰუკი: ყველა მოთხოვნა თიქეთად იქცევა და ერთ საუბარში გრძელდება.',['პასუხი კლიენტს და შიდა შენიშვნა ერთი ფანჯრიდან','SLA პრიორიტეტის მიხედვით, შეჩერებით და გაგრძელებით','დუბლიკატების გაერთიანება, შაბლონები, ნახსენები კოლეგები']],
    ['visits','ვიზიტები','დაგეგმეთ, ვინ სად მიდის, და ნახეთ მთელი გუნდის დატვირთვა კვირის, დღის ან თვის ხედში.',['კლიენტს შეტყობინება ელფოსტით და SMS-ით','მარშრუტი რუკაზე, მგზავრობის დროით','ფოტოები, ჩეკლისტი და კლიენტის ხელმოწერა ტელეფონიდან']],
    ['invoices','ფინანსები','ინვოისი, ხელშეკრულება და ჩარიცხვა ერთმანეთს ებმის, ასე რომ ჩანს, ვის რა აქვს გადასახდელი.',['ყოველთვიური ინვოისი ხელშეკრულებიდან ავტომატურად','ბარათით გადახდა ინვოისის გვერდიდან','შეხსენებები ვადამდე და ვადის შემდეგ']],
    ['deals','CRM','გარიგებები ეტაპებად, შემდეგი ნაბიჯით და პასუხისმგებლით. მოგებული გარიგება პირდაპირ ინვოისად გადადის.',['კონტაქტები, ზარები და დაგეგმილი გადარეკვა','ხარჯი და მარჟა თითოეულ გარიგებაზე','საიტის ფორმიდან შემოსული მოთხოვნები']],
    ['calendar','კალენდარი და HR','შვებულებები, ვიზიტები და ღონისძიებები ერთ კალენდარში. მოთხოვნას მენეჯერი და HR ადასტურებენ.',['შვებულების ნაშთი და წლიური ლიმიტი','მოსვლისა და წასვლის აღრიცხვა','ორგანიზაციული სტრუქტურა და თანამშრომლის ბეიჯი']],
    ['analytics','ანალიტიკა','თიქეთები, ვიზიტები, გაყიდვები და ფინანსები: რა მოცულობაა, ვინ არის დატვირთული და სად არის დავალიანება.',['ყოველთვიური რეპორტი კლიენტს, PDF-ით','ექსპორტი Excel-ში და CSV-ში','საკუთარი დაშბორდი ვიჯეტებისგან']]
  ],
  portalsTitle: 'ორი პორტალი, თითო თავისი საქმისთვის',
  portals: [
    ['portal','კლიენტის პორტალი','კლიენტი აღარ რეკავს, რომ გაიგოს, რა ხდება. შედის და ხედავს.',['თიქეთის გახსნა ტექსტით, ფაილებით და სქრინშოტით','პროგრესი და პასუხისმგებელი სპეციალისტი','ჩატი სპეციალისტთან და გადმორეკვის მოთხოვნა','SOS ღილაკი გადაუდებელი შემთხვევისთვის','ინვოისები, გადახდები და რეპორტები','რამდენიმე კომპანია ერთი ანგარიშით']],
    ['myday','თანამშრომლის პორტალი','ტელეფონშიც და კომპიუტერშიც თანამშრომელი ხედავს თავის დღეს: სად მიდის და რა აქვს გასაკეთებელი.',['დღის ვიზიტები: გზაში ვარ, დავიწყე, დავასრულე','მინიჭებული თიქეთები და სამუშაო დროის აღრიცხვა','ჩატი კოლეგებთან, ჯგუფებით და ფაილებით','შვებულების, ავანსის და ზეგანაკვეთურის მოთხოვნა','მოსვლისა და წასვლის მონიშვნა','შეტყობინებები, მშვიდი საათებით']]
  ],
  modulesTitle: 'მოდულები', modulesLead: 'თიქეთები ყოველთვის ჩართულია. დანარჩენს რთავთ მაშინ, როცა დაგჭირდებათ.',
  modules: [
    ['კლიენტთან მუშაობა',[['ვიზიტები','დაგეგმვა, მარშრუტი, დადასტურება ადგილზე'],['CRM','კონტაქტები, გარიგებები, ზარები, ავტომატიზაცია'],['SMS','შეტყობინებები კლიენტებსა და გუნდს'],['ჩატი','მიმოწერა გუნდში და კლიენტთან, რეალურ დროში']]],
    ['გუნდი',[['HR','შვებულება, დასწრება, დოკუმენტები, სტრუქტურა'],['კალენდარი','ღონისძიებები, შვებულებები და ვიზიტები ერთად'],['დოკუმენტაცია','შიდა ცოდნის ბაზა ვერსიებით და წვდომით'],['თამაშები','ჭადრაკი და გუნდური თამაშები შესვენებისთვის']]],
    ['ფული და რესურსი',[['ფინანსები','ინვოისები, ხელშეკრულებები, ჩარიცხვები'],['ავტოპარკი','მანქანები რუკაზე, მარშრუტები, სერვისი'],['AI ასისტენტი','კითხვები თქვენს მონაცემებზე, ჩატის ფანჯრიდან']]]
  ],
  supportTitle: 'მხარდაჭერა, რომელიც ვადას არ ტოვებს',
  support: [['SLA და ვადები','ყოველ პრიორიტეტს თავისი ვადა აქვს. ვადაგადაცილებული და რისკის ქვეშ მყოფი თიქეთები დღის შეჯამებაში მოდის.'],['ონლაინ ჩატი','კლიენტი პორტალიდან წერს თავის სპეციალისტს. პასუხი მაშინვე ჩანს, წაუკითხავზე კი შეხსენება მიდის.'],['SOS','გადაუდებელი თიქეთი სიის თავში ხვდება და დახურვამდე იქ რჩება.'],['შეფასება','დახურვის შემდეგ კლიენტი აფასებს მუშაობას ერთიდან ხუთ ვარსკვლავამდე.']],
  controlTitle: 'მართვის შესაძლებლობები',
  control: [['როლები და უფლებები','განსაზღვრეთ, ვინ რომელ კომპანიას, გვერდსა და ღილაკს ხედავს.'],['უსაფრთხო შესვლა','ორეტაპიანი დადასტურება ელფოსტით, SMS-ით ან აპით. შესვლა Google-ისა და Microsoft-ის ანგარიშით.'],['აქტივობის ჟურნალი','ვინ რა შეცვალა, როდის და საიდან: ვებიდან, მობილურიდან თუ API-დან.'],['თქვენი ბრენდი','საკუთარი დომენი, წერილის ხელმოწერა და ინვოისის დიზაინი.'],['შეტყობინებები','თითოეულ მოვლენაზე აირჩიეთ: ელფოსტა, SMS, push თუ ზარი სისტემაში.'],['ინტეგრაციები','REST API, ვებჰუკები, Outlook, GPS პროვაიდერები, საქართველოს ბანკი და Claude MCP-ით.']],
  langTitle: 'ქართულად და ინგლისურად', langText: 'ყველა თავის ენას ირჩევს. კოლეგა ინგლისურად მუშაობს, კლიენტი კი იმავე თიქეთს ქართულად ხედავს და წერილსაც ქართულად იღებს.',
  langRows: [['ახალი თიქეთი','New ticket'],['მიენიჭა სპეციალისტს','Assigned to a specialist'],['პასუხის საშუალო დრო','Average response time'],['გადმომირეკეთ','Request a call back']],
  updatesTitle: 'რა დაემატა ბოლოს', updatesAll: 'ყველა განახლება',
  updatesPage: 'განახლებები', updatesLead: 'ახალი ფუნქციები და გაუმჯობესებები თვეების მიხედვით.', filter: 'მოდული', all: 'ყველა', back: 'მთავარი', emptyFilter: 'ამ მოდულს 2026 წელს ცალკე განახლება არ ჰქონია.',
  types: {feature:'ახალი',improvement:'გაუმჯობესება'},
  months: ['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],
  mods: {tickets:'თიქეთები',visits:'ვიზიტები',crm:'CRM',finance:'ფინანსები',hr:'HR',dashboard:'დაშბორდი',analytics:'ანალიტიკა',companies:'კომპანიები','customer-portal':'კლიენტის პორტალი',chat:'ჩატი',files:'ფაილები',fleet:'ავტოპარკი',games:'თამაშები',calendar:'კალენდარი',notifications:'შეტყობინებები',settings:'პარამეტრები',mobile:'მობილური',integrations:'ინტეგრაციები',platform:'პლატფორმა'},
  contactTitle: 'მოგვწერეთ და გაჩვენებთ', contactLead: 'გვითხარით, რით ხართ დაკავებული და რამდენი ადამიანი მუშაობს თქვენთან. სისტემას თქვენს მაგალითზე გაჩვენებთ.',
  form: {name:'სახელი',company:'კომპანია',contact:'ტელეფონი ან ელფოსტა',msg:'რა გჭირდებათ?',send:'წერილის მომზადება',note:'ღილაკი გახსნის თქვენს ელფოსტას შევსებული წერილით. გაგზავნა თქვენზეა.',done:'თუ ელფოსტა არ გაიხსნა, მოგვწერეთ პირდაპირ:',subject:'მოთხოვნა საიტიდან',err:'შეავსეთ ეს ველი'},
  phone:'ტელეფონი', email:'ელფოსტა', address:'მისამართი', addressVal:'თბილისი, ჭავჭავაძის გამზირი 37მ',
  footer:'{name} არის {company}-ის პროდუქტი.'
},
en: {
  lang: 'en', other: 'ka', otherLabel: 'ქართული', otherShort: 'KA',
  title: '{name}: support, visits and invoices in one system',
  desc: 'Tickets, a customer portal, field visits, CRM, finance and HR in one system, in Georgian and English.',
  skip: 'Skip to content', menu: 'Menu',
  nav: [['#screens','Features'],['#portals','Portals'],['#modules','Modules'],['#control','Management'],['updates/','Updates']],
  cta: 'Contact us',
  h1: 'From a client’s message to a paid invoice, in one system',
  lead: '{name} brings tickets, visits, chat and finance together. Clients see what is happening with their request, and your team sees what needs doing.',
  see: 'See the screens',
  demo: {
    title: 'One ticket from both sides', hint: 'Pick a stage to see what each side is looking at.',
    client: 'The client sees', staff: 'The team sees', subject: 'Wi-Fi drops on the second floor',
    clientWho: 'Veranda Hotel', status: 'Status', assignee: 'Assignee', priority: 'Priority', high: 'High', none: 'Unassigned', who: 'Levan Japaridze',
    steps: ['Client writes','Team replies','Visit is booked','Work is done','Invoice is paid'],
    statuses: ['Open','In progress','In progress','Closed','Closed'],
    clientLog: [['me','12:13','The internet has been dropping since morning and guests are complaining. Can you take a look?'],['them','13:03','I can see the access point is unstable. I will come by today and check it on site.'],['event','14:35','Levan is on the way, arriving around 15:00'],['event','16:10','Work finished, you signed it off'],['event','18:20','Invoice paid by card']],
    staffLog: [['event','12:13','New ticket from e-mail, SLA clock started'],['note','12:50','Internal note: this access point also failed in March, take the spare'],['event','14:35','Visit at 15:00, route is on the map'],['event','16:10','Photos, checklist and client signature attached'],['event','18:20','Payment matched to the invoice, deal won']],
    noteTag: 'Hidden from the client'
  },
  screensTitle: 'What it does', screensLead: 'These screens come from the product itself. The companies and names are made up.',
  screens: [
    ['ticket','Tickets','E-mail, portal, API or webhook: every request becomes a ticket and continues as one conversation.',['Reply to the client or leave an internal note from the same window','SLA by priority, with pause and resume','Merging duplicates, reply templates, mentions']],
    ['visits','Visits','Plan who goes where, and see the whole team’s load by week, day or month.',['Clients are notified by e-mail and SMS','A route on the map with drive times','Photos, checklist and client signature from the phone']],
    ['invoices','Finance','Invoices, contracts and incoming payments are linked, so you can see who owes what.',['Monthly invoices generated from contracts','Card payment from the invoice page','Reminders before and after the due date']],
    ['deals','CRM','Deals in stages, each with a next step and an owner. A won deal goes straight to an invoice.',['Contacts, calls and planned callbacks','Cost and margin on every deal','Leads from your website form']],
    ['calendar','Calendar and HR','Leave, visits and events in one calendar. Requests are approved by the manager and HR.',['Leave balance and yearly allowance','Check-in and check-out','Org chart and employee badges']],
    ['analytics','Analytics','Tickets, visits, sales and finance: how much there is, who is busy, and what is still owed.',['A monthly report for each client, with PDF','Export to Excel and CSV','Your own dashboard built from widgets']]
  ],
  portalsTitle: 'Two portals, each built for its own job',
  portals: [
    ['portal','Customer portal','Clients no longer call to ask what is going on. They sign in and see it.',['Open a ticket with text, files and screenshots','Progress and the specialist in charge','Chat with the specialist or request a call back','An SOS button for emergencies','Invoices, payments and reports','Several companies under one account']],
    ['myday','Employee portal','On a phone or a computer, employees see their day: where they are going and what is waiting.',['Today’s visits: on my way, started, done','Assigned tickets and time tracking','Chat with colleagues, with groups and files','Leave, salary advance and overtime requests','Check-in and check-out','Notifications with quiet hours']]
  ],
  modulesTitle: 'Modules', modulesLead: 'Tickets are always on. Switch on the rest when you need it.',
  modules: [
    ['Working with clients',[['Visits','Planning, routes, sign-off on site'],['CRM','Contacts, deals, calls, automation'],['SMS','Messages to clients and the team'],['Chat','Real-time messages within the team and with clients']]],
    ['Team',[['HR','Leave, attendance, documents, structure'],['Calendar','Events, leave and visits together'],['Documentation','Internal knowledge base with versions and access'],['Games','Chess and team games for a break']]],
    ['Money and resources',[['Finance','Invoices, contracts, incoming payments'],['Fleet','Cars on the map, trips, servicing'],['AI assistant','Ask about your own data from a chat window']]]
  ],
  supportTitle: 'Support that keeps its deadlines',
  support: [['SLA and deadlines','Each priority has its own deadline. Overdue and at-risk tickets arrive in a daily digest.'],['Online chat','Clients write to their specialist from the portal. Replies show at once, and unread messages trigger a reminder.'],['SOS','An emergency ticket goes to the top of the list and stays there until it is closed.'],['Ratings','After a ticket closes, the client rates the work from one to five stars.']],
  controlTitle: 'Management',
  control: [['Roles and permissions','Decide who sees which company, page and button.'],['Secure sign-in','Two-step verification by e-mail, SMS or app. Sign in with Google or Microsoft.'],['Activity log','Who changed what, when, and from where: web, mobile or API.'],['Your brand','Your own domain, e-mail signature and invoice design.'],['Notifications','Choose per event: e-mail, SMS, push or the in-app bell.'],['Integrations','REST API, webhooks, Outlook, GPS providers, Bank of Georgia, and Claude through MCP.']],
  langTitle: 'In Georgian and English', langText: 'Everyone picks their own language. A colleague works in English while the client sees the same ticket, and gets e-mails, in Georgian.',
  langRows: [['ახალი თიქეთი','New ticket'],['მიენიჭა სპეციალისტს','Assigned to a specialist'],['პასუხის საშუალო დრო','Average response time'],['გადმომირეკეთ','Request a call back']],
  updatesTitle: 'Recently added', updatesAll: 'All updates',
  updatesPage: 'Updates', updatesLead: 'New features and improvements, month by month.', filter: 'Module', all: 'All', back: 'Home', emptyFilter: 'This module had no separate updates in 2026.',
  types: {feature:'New',improvement:'Improved'},
  months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  mods: {tickets:'Tickets',visits:'Visits',crm:'CRM',finance:'Finance',hr:'HR',dashboard:'Dashboard',analytics:'Analytics',companies:'Companies','customer-portal':'Customer portal',chat:'Chat',files:'Files',fleet:'Fleet',games:'Games',calendar:'Calendar',notifications:'Notifications',settings:'Settings',mobile:'Mobile',integrations:'Integrations',platform:'Platform'},
  contactTitle: 'Write to us and we will show you', contactLead: 'Tell us what you do and how many people work with you. We will walk you through the system using your own example.',
  form: {name:'Name',company:'Company',contact:'Phone or e-mail',msg:'What do you need?',send:'Prepare the e-mail',note:'The button opens your e-mail app with the message filled in. You press send.',done:'If your e-mail app did not open, write to us directly:',subject:'Request from the website',err:'Fill in this field'},
  phone:'Phone', email:'E-mail', address:'Address', addressVal:'37M Chavchavadze Avenue, Tbilisi',
  footer:'{name} is a product of {company}.'
}};
