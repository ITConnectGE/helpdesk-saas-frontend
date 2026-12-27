// Product history, taken from the commits of the product repository (state of 27 December 2026).
export const start = '2024-03-27', total = 2735;
// changes per month
export const months = { '2024-03':20,'2024-04':18,'2024-05':6,'2024-06':3,'2025-07':58,'2025-11':2,'2025-12':35,'2026-01':279,'2026-02':245,'2026-03':704,'2026-04':158,'2026-05':141,'2026-06':56,'2026-07':9,'2026-08':148,'2026-09':202,'2026-10':110,'2026-11':317,'2026-12':224 };
// [date, module or '', title, text]
// The month is shown on the updates page; the day only sets the order.
export const phases = [
  { h:['დასაწყისი','The beginning'], y:'2024', e:[
    ['2024-03-27','tickets',['პირველი კოდი','The first code'],['თიქეთები, საუბარი და რეგისტრაციის ჟურნალი.','Tickets, conversations and a registration log.']],
    ['2024-04-04','',['ცოცხალი აქტივობა','Live activity'],['ჩანს, ვინ რას აკეთებს, რეალურ დროში.','See who is doing what, in real time.']],
    ['2024-06-11','tickets',['წერილიდან თიქეთი','E-mail becomes a ticket'],['ფოსტის დამუშავების პირველი ვერსია.','The first version of the mail handler.']] ] },
  { h:['ახალი საფუძველი','A new foundation'], y:'2025', e:[
    ['2025-07-25','tickets',['სწრაფი სიები და ფილტრები','Fast lists and filters'],['თიქეთების ძებნა და ფილტრაცია თავიდან აეწყო.','Ticket search and filtering were rebuilt.']],
    ['2025-07-26','hr',['HR და დასწრება','HR and attendance'],['თანამშრომლების გვერდი და თვის ნამუშევარი საათები.','An employee page and hours worked each month.']],
    ['2025-12-23','finance',['პირველი ინვოისი','The first invoice'],['ბილინგის პირველი ვერსია.','The first version of billing.']],
    ['2025-12-30','hr',['შვებულების მოთხოვნა','Leave requests'],['დამტკიცება და უარი კომენტარით.','Approve or decline with a note.']] ] },
  { h:['პლატფორმად ქცევა','Becoming a platform'], y:'2026', e:[
    ['2026-01-27','',['ცალკე ბაზა თითო კომპანიას','A separate database for each company'],['სისტემა ბევრ ორგანიზაციას ემსახურება, მონაცემები კი ერთმანეთს არ ერევა.','The system serves many organisations and keeps their data apart.']],
    ['2026-01-29','',['ორეტაპიანი შესვლა','Two-step sign-in'],['აპლიკაციით, შემდეგ SMS-ით და ელფოსტითაც.','With an app, and later by SMS and e-mail too.']],
    ['2026-01-30','analytics',['თვის რეპორტი ელფოსტით','A monthly report by e-mail'],['დიაგრამები, თიქეთების სია და PDF.','Charts, the list of tickets and a PDF.']],
    ['2026-02-10','tickets',['თიქეთების გაერთიანება','Merging tickets'],['რამდენიმე თიქეთი ერთ მთავარში.','Several tickets into one.']],
    ['2026-02-12','visits',['ვიზიტები','Visits'],['დაგეგმვა, შეტყობინებები და კალენდარი.','Scheduling, notifications and calendar invites.']],
    ['2026-03-17','chat',['ჩატი საკუთარ სერვერზე','Chat on our own server'],['შეტყობინებები გარე სერვისის გარეშე მოდის.','Messages arrive without an outside service.']],
    ['2026-03-26','crm',['CRM','CRM'],['კონტაქტები, კომპანიები და გაყიდვები.','Contacts, companies and sales.']],
    ['2026-03-28','ai',['AI ასისტენტი','AI assistant'],['კითხვა ჩატში და პასუხი სისტემიდან.','Ask in a chat and get an answer from the system.']],
    ['2026-04-10','tickets',['თიქეთი სიის გვერდით','A ticket beside the list'],['წაიკითხეთ და უპასუხეთ სიიდან გაუსვლელად.','Read and reply without leaving the list.']],
    ['2026-04-19','mcp',['Claude და MCP','Claude and MCP'],['სისტემასთან მუშაობა ჩვეულებრივი წინადადებით. იმავე დღეს დაემატა Gemini და Google-ით შესვლა.','Work with the system in plain sentences. Gemini and Google sign-in arrived the same day.']],
    ['2026-05-23','',['ვებჰუკები','Webhooks'],['მონიტორინგი თავად ხსნის თიქეთს.','Monitoring opens tickets by itself.']],
    ['2026-05-25','',['ქართული ენა','Georgian language'],['პორტალი, წერილები და შეტყობინებები ქართულად.','The portal, e-mails and notifications in Georgian.']],
    ['2026-06-05','tickets',['SLA და რუკა','SLA and the map'],['ვადები პრიორიტეტით და კლიენტები რუკაზე.','Deadlines by priority, and clients on a map.']] ] },
  { h:['ბიზნესის მართვა','Running the business'], y:'2026', e:[
    ['2026-07-15','hr',['HR მოთხოვნა სხვის ნაცვლად','HR requests for someone else'],['ადმინისტრატორი ავსებს და ასწორებს.','An administrator can file and edit them.']],
    ['2026-08-20','crm',['CRM თავიდან','CRM rebuilt'],['დაფა, ავტომატიზაცია და Outlook კალენდარი.','A board, automations and the Outlook calendar.']],
    ['2026-08-27','visits',['დღის დაფა','The day board'],['ვიზიტი გადატანით იგეგმება.','Visits are planned by dragging.']],
    ['2026-09-06','hr',['ხელმოწერილი განცხადება','Signed statements'],['შვებულებას მენეჯერი და HR აწერენ ხელს.','The manager and HR both sign a leave request.']],
    ['2026-09-16','finance',['ფინანსები','Finance'],['ნაწილობრივი გადახდა, დაბრუნება, ხელშეკრულებები და ბანკის ჩარიცხვები.','Part payments, refunds, contracts and bank transfers.']],
    ['2026-10-04','',['ახალი კლიენტის პორტალი','A new client portal'],['ჩატი, ინვოისები და SOS ღილაკი.','Chat, invoices and an SOS button.']],
    ['2026-10-20','crm',['გარიგების ახალი გვერდი','A new deal page'],['კლიენტის თიქეთები, გადახდები და მარჟა ერთად.','The client’s tickets, payments and margin together.']],
    ['2026-11-09','finance',['ინვოისის დიზაინერი','Invoice designer'],['თითო ინვოისს თავისი შაბლონი.','Each invoice can have its own template.']],
    ['2026-11-23','finance',['rs.ge','rs.ge'],['ანგარიშ-ფაქტურები ავტომატურად იკითხება და ჩარიცხვებს ებმის.','VAT invoices are read automatically and linked to transfers.']],
    ['2026-11-25','tickets',['თიქეთი ჩატის სახით','Tickets as a chat'],['მიმოწერა იკითხება ისე, როგორც მესენჯერში.','The thread reads like a messenger.']],
    ['2026-11-30','',['შეტყობინებები ტელეფონზე','Notifications on the phone'],['თიქეთი, პასუხი და ვიზიტი აპლიკაციაში.','Tickets, replies and visits in the app.']] ] },
  { h:['ახლა','Now'], y:'2026', e:[
    ['2026-12-01','files',['ფაილების მენეჯერი','File manager'],['ყველა ფაილი ერთ ადგილას.','All files in one place.']],
    ['2026-12-09','fleet',['Fleet GPS-ით','Fleet with GPS'],['მგზავრობები, სიჩქარე, სერვისი და ყველა მანქანის ისტორია.','Trips, speed, service and the history of every car.']],
    ['2026-12-09','',['განახლება გათიშვის გარეშე','Updates without downtime'],['ახალი ვერსია ისე ინსტალირდება, რომ მუშაობა არ წყდება.','A new version is installed while people keep working.']],
    ['2026-12-10','',['საკუთარი დაშბორდი','Your own dashboard'],['ვიჯეტებს თავად ირჩევთ და ალაგებთ.','Choose the widgets and arrange them yourself.']],
    ['2026-12-12','visits',['მარშრუტი საცობებით','Routes with traffic'],['დღის გზა რუკაზე, თითო ადამიანისთვის.','The day’s route on a map for each person.']],
    ['2026-12-20','games',['თამაშები','Games'],['შესვენება კოლეგებთან ერთად.','A break with colleagues.']] ] }
];
