// The "What's new" page: each entry starts from a client's problem, not from our changelog.
// [id, module, clip ('' = use the screenshot), problem, headline, text]
export const fresh = [
  ['fleet','fleet','fleet',['არ ვიცი, მანქანები სად დადიან','I don’t know where our cars go'],['თითო მანქანის დღე რუკაზე','Every car’s day on the map'],['ხედავთ, სად გაჩერდა მანქანა, რა სიჩქარით იარა და როდის დაბრუნდა.','See where a car stopped, how fast it went and when it came back.']],
  ['bank','finance','bank',['ჩარიცხვებს ხელით ვარჩევ','I match bank transfers by hand'],['ჩარიცხვა თავად პოულობს ინვოისს','A transfer finds its own invoice'],['ბანკიდან შემოსულ თანხას სისტემა ინვოისებს უდარებს. თქვენ მხოლოდ ადასტურებთ.','The system compares incoming money with your invoices. You only confirm.']],
  ['visits','visits','visits',['ვიზიტები ზარებით იგეგმება','We plan visits over the phone'],['დღის გეგმა ერთი გადატანით','A day planned in one drag'],['გადაიტანეთ მოთხოვნა სპეციალისტის დღეში. კლიენტი შეტყობინებას მიიღებს, მარშრუტი კი საცობებსაც ითვალისწინებს.','Drag a request into a specialist’s day. The client is notified, and the route takes traffic into account.']],
  ['tickets','tickets','tickets',['კლიენტის წერილები იკარგება','Client e-mails get lost'],['ყველა მოთხოვნა ერთ საუბარში','Every request in one conversation'],['წერილი თავად იქცევა თიქეთად, მიმოწერა კი ისე იკითხება, როგორც მესენჯერში.','An e-mail becomes a ticket by itself, and the thread reads like a messenger.']],
  ['portal','chat','',['კლიენტი სულ რეკავს და სტატუსს კითხულობს','Clients keep calling to ask for the status'],['კლიენტი პასუხს თავად ხედავს','Clients see the answer themselves'],['პორტალში ჩანს პროგრესი, ინვოისები და ჩატი სპეციალისტთან. სასწრაფო საქმისთვის SOS ღილაკია.','The portal shows progress, invoices and a chat with the specialist. An SOS button is there for urgent cases.']],
  ['deals','crm','crm',['გაყიდვები ცხრილში მაქვს','Our sales live in a spreadsheet'],['გარიგებები ერთ დაფაზე','Deals on one board'],['გადაიტანეთ გარიგება ახალ ეტაპზე და ნახეთ კლიენტის თიქეთები, გადახდები და მარჟა ერთად.','Move a deal to its next stage and see the client’s tickets, payments and margin together.']]
];
export const also = [
  ['finance',['ანგარიშ-ფაქტურები rs.ge-დან','VAT invoices from rs.ge'],['ავტომატურად იკითხება და ჩარიცხვებს ებმის.','Read automatically and linked to payments.']],
  ['finance',['ინვოისი თქვენს სტილში','Invoices in your style'],['თითო ინვოისს თავისი შაბლონი.','Each invoice can have its own template.']],
  ['hr',['ხელმოწერილი შვებულება','Signed leave requests'],['მენეჯერი და HR სისტემაშივე აწერენ ხელს.','The manager and HR sign inside the system.']],
  ['files',['ყველა ფაილი ერთ ადგილას','All files in one place'],['ძებნით, საქაღალდეებითა და თეგებით.','With search, folders and tags.']],
  ['reports',['თვის რეპორტი ელფოსტით','A monthly report by e-mail'],['დიაგრამები, თიქეთების სია და PDF.','Charts, the list of tickets and a PDF.']],
  ['mcp',['Claude თქვენს სისტემაში','Claude in your system'],['სთხოვეთ ჩვეულებრივი წინადადებით.','Ask it in plain sentences.']]
];
export const newsText = {
  h:['რა გიშლით ხელს მუშაობაში?','What slows your work down?'], p:['აირჩიეთ და ნახეთ, როგორ წყვეტს ამას სისტემა. ყველაფერი აქ 2026 წელს დაემატა ან განახლდა.','Pick one and see how the system solves it. Everything here was added or improved in 2026.'],
  show:['მაჩვენეთ ჩემს მაგალითზე','Show me on my own example'], mod:['სრულად მოდულზე','More about this module'], also:['კიდევ რა დაემატა','Also new'],
  bandT:['გჭირდებათ ის, რაც აქ არ არის?','Need something that isn’t here?'], bandP:['გვითხარით, რას აკეთებთ ჯერ კიდევ ხელით. ახალ ფუნქციას ნებისმიერ მოდულში დაგიმატებთ.','Tell us what you still do by hand. We can add a new function to any module.'],
  home:['ახალი შესაძლებლობები','New this year'], all:['ყველა სიახლე','Everything new']
};
