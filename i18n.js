/* Thai / English switch.
   Content stays in index.html + data.js as written; this file translates the rendered page (text nodes + a few aria attributes)
   using exact-match dictionaries and a few patterns. Names, handles and technical terms are intentionally left as they are.
   - EN dictionary: Thai text -> English
   - TH dictionary: English text -> Thai
   To change a translation or add a new sentence, edit the dictionaries below. */
(() => {
  const EN = {
    'โปสเตอร์สินค้าและงานออกแบบกราฟิก': 'Product posters and graphic design',
    'จากการเข้าใจคน สู่คอนเทนต์ที่ตอบโจทย์แบรนด์': 'From understanding people to content that serves the brand',
    'ทำความเข้าใจ Influencer': 'Understand the influencer',
    'วางแนวคิดคอนเทนต์': 'Shape the content concept',
    'บรีฟและประสานงาน': 'Brief and coordinate',
    'กำหนดทิศทางภาพ': 'Set the photo direction',
    'พูดคุยเพื่อเข้าใจความต้องการและตัวตนของ Influencer แต่ละราย': 'Talk through each influencer’s needs and personality',
    'แยกแนวทางเป็น Paid Media และ Organic พร้อมเป้าหมายที่ชัดเจน': 'Split the approach into paid media and organic, with clear goals',
    'ทำบรีฟและคุยเงื่อนไขการผลิตให้ทุกคนไปทิศทางเดียวกัน': 'Write the brief and agree on production terms so everyone moves in the same direction',
    'หา Reference วางโทนภาพ และประสานการโพสท่าในสตูดิโอ': 'Find references, set the mood and tone, and coordinate studio poses',
    'แก้ปัญหาเฉพาะหน้าได้ดี': 'Solves problems on the spot',
    'พร้อมเรียนรู้สิ่งใหม่และตามทันกระแส': 'Ready to learn new things and keep up with trends',
    'สื่อสารและประสานงานกับผู้อื่น': 'Communicates and coordinates with others',
    'คิดสร้างสรรค์ควบคู่กับการวิเคราะห์ข้อมูล': 'Thinks creatively alongside data analysis',
    'จัดการเวลาและทำงานหลายอย่างได้': 'Manages time and handles several tasks at once',
    'วางแผนและพัฒนาแนวคิดคอนเทนต์ให้เหมาะสมกับภาพลักษณ์ของแบรนด์และเอกลักษณ์ของอินฟลูเอนเซอร์': 'Plan and develop content concepts that suit the brand image and each influencer’s identity',
    'จัดทำสตอรี่บอร์ดและนำเสนอแนวทางการผลิตคอนเทนต์': 'Create storyboards and present the content production approach',
    'วิเคราะห์กระแสและประยุกต์ใช้คอนเทนต์ที่กำลังได้รับความนิยมให้สอดคล้องกับแบรนด์และอินฟลูเอนเซอร์': 'Analyse trends and adapt popular content to fit the brand and influencers',
    'ติดตามและวิเคราะห์ผลการดำเนินงานของคอนเทนต์ ทั้งด้าน Organic Reach และโฆษณาแบบชำระเงิน (Paid Ads)': 'Track and analyse content performance, covering both organic reach and paid ads',
    'วางแผนและผลิตวิดีโอทั้งรูปแบบ Long-form และ Short-form': 'Plan and produce videos in both long-form and short-form formats',
    'กำหนดองค์ประกอบและทิศทางการนำเสนอของวิดีโอให้มีความสอดคล้องกัน': 'Define the composition and presentation direction so the videos stay consistent',
    'จัดเตรียมแสง องค์ประกอบภาพ และกำกับท่าทางของแบบให้เหมาะสมกับแนวคิดการถ่ายทำ': 'Set up lighting and composition and direct the model’s poses to suit the shoot concept',
    'คิดสร้างสรรค์แนวทางการนำเสนอและผลิตโพสต์ให้สอดคล้องกับวัตถุประสงค์ของแบรนด์': 'Develop creative presentation ideas and produce posts that match the brand’s objectives',
    'ถ่ายทำวิดีโอรูปแบบ Long-form ภายในสตูดิโอเพื่อเผยแพร่': 'Shoot long-form videos in the studio for publishing',
    'ควบคุมระบบไลฟ์สตรีม และสลับภาพจากกล้องหลายมุมมอง': 'Operate the livestream system and switch between multiple camera angles',
    'ตรวจสอบระบบเสียง ไมโครโฟน และอุปกรณ์ที่เกี่ยวข้องก่อนและระหว่างการถ่ายทอดสด และสแตนบายเพื่อแก้ไขปัญหาเฉพาะหน้าระหว่างการถ่ายทอดสด': 'Check the audio, microphones and related equipment before and during the broadcast, and stand by to fix problems on the spot, e.g. mic problems or no sound',
    'Coordinator (จัดหา influencer)': 'Coordinator (influencer sourcing)',
    'ค้นคว้าและคัดเลือกประเด็นข่าวประจำวันเพื่อนำมาต่อยอดเป็นเรื่องราวที่น่าสนใจ': 'Research and select daily news topics to develop into interesting stories',
    'วิเคราะห์ประเด็นเชื่อมโยงและหาแง่มุมใหม่เพื่อขยายกลุ่มเป้าหมายและเพิ่มความน่าสนใจให้กับเนื้อหา': 'Analyse related angles and find new perspectives to widen the audience and make the content more engaging',
    'เขียนสคริปต์และจัดทำ Storyboard เพื่อวางลำดับการนำเสนอ': 'Write scripts and create storyboards to plan the order of the presentation',
    'บันทึกเสียงประกอบวิดีโอ': 'Record voice-over for the video',
    'ตัดต่อวิดีโอตามเสียงบรรยาย พร้อมเรียบเรียงและสลับฟุตเทจให้สอดคล้องกับเนื้อหา': 'Edit the video to the narration, arranging and cutting between footage to match the content',
    'จัดทำภาพประกอบด้วย Adobe Photoshop หรือเครื่องมือ AI ในกรณีที่ไม่มีภาพที่เหมาะสม': 'Create illustrations with Adobe Photoshop or AI tools when no suitable image is available',
    'ออกแบบภาพปกวิดีโอให้สอดคล้องกับเนื้อหาและรูปแบบของแต่ละคลิป': 'Design video cover images that match each clip’s content and format',
    'ตั้งแต่คัดเลือกอินฟลูเอนเซอร์ ไปจนถึงวางแผนคอนเทนต์ ประสานงานการผลิต และติดตามผลหลังจบงาน': 'From selecting influencers to planning content, coordinating production and tracking the results once the work is done.',
    'คัดเลือก': 'Select',
    'ค้นหาและคัดเลือกอินฟลูเอนเซอร์ที่เหมาะกับงาน': 'Find and select influencers who suit the job',
    'รวบรวมข้อมูล': 'Compile data',
    'จัดทำข้อมูลอินฟลูเอนเซอร์ และพรีเซนต์เสนอบริษัท': 'Compile influencer profiles and present them to the company',
    'วางแผนคอนเทนต์': 'Plan content',
    'ออกแบบคอนเทนต์ให้เข้ากับแบรนด์และตัวอินฟลูเอนเซอร์ พร้อมสตอรี่บอร์ด': 'Shape content to fit the brand and the influencer, with a storyboard',
    'ประสานงาน': 'Coordinate',
    'ประสานงานการผลิตงาน': 'Coordinate the production',
    'ติดตามผล': 'Track results',
    'ติดตามผล Organic และ Paid Ads สรุปรีพอร์ต และทำจ่ายตามรอบ': 'Track organic and paid results, write the report and prepare payments each round',
    'ฝึกงาน': 'Internship',
    'บริหารจัดการประสานงาน คัดเลือก influencer': 'Manage coordination and select influencers',
    'รวบรวมและจัดทำข้อมูล Influencer เพื่อใช้ในการวางแผนคอนเทนต์และประสานงานการผลิตงาน': 'Compile influencer data used to plan content and coordinate production',
    'คณะนิเทศศาสตร์ เอกมัลติมีเดีย มหาวิทยาลัยรังสิต เกียรตินิยม': 'Faculty of Communication Arts (Multimedia), Rangsit University, with honours',
    'มหาวิทยาลัยรังสิต': 'Rangsit University',
    'ครีเอทีฟ': 'Creative', 'ตัดต่อ': 'Editing', 'กราฟิก': 'Graphics',
    'หาหัวข้อข่าวแต่ละวันที่สามารถจับมาทำเป็นเรื่องราวได้': 'Find each day’s news topics that can be turned into stories',
    'หาจุดเปรียบเทียบ เจาะกลุ่มเป้าหมายใหม่ๆ ที่เชื่อมโยงเรื่องหลักไปสู่เรื่องราวอื่นๆ': 'Find comparison angles to reach new audiences, linking the main story to other stories',
    'เขียนสคริปต์ วางสตอรี่บอร์ด ว่าควรเปิดด้วย hook แบบไหน ทำยังไงให้คนไม่เลื่อนคลิปผ่านก่อนจบ': 'Write scripts and storyboards: decide what kind of hook to open with and how to keep viewers from scrolling past before the end',
    'พากย์เสียงประกอบคลิป': 'Record voice-over for the clip',
    'ตัดคลิปตามเสียงไกด์ที่พากย์ไว้ ตัดสลับฟุตเทจวิดีโอ และมีเสียงประกอบตลอด เพื่อไม่ให้คลิปมี dead air': 'Cut the clip to the recorded guide voice, intercutting video footage with sound throughout so there is no dead air',
    'ในกรณีที่หาภาพไม่ได้ ต้องทำเองผ่านโปรแกรม Photoshop หรือใช้ AI ช่วยประกอบการทำงาน': 'When no suitable image can be found, create it in Photoshop or use AI to assist the work',
    'ออกแบบภาพปกสำหรับแต่ละคลิป': 'Design the cover image for each clip',
    'การตลาด': 'Marketing', 'วิดีโอและถ่ายภาพ': 'Video and photography', 'ไลฟ์สตรีม': 'Livestream',
    'วางแผนการสร้างคอนเทนต์ ให้สอดคล้องกับอินฟลูเอ็นเซอร์แต่ละคน': 'Plan content to suit each influencer',
    'วางสตอรี่บอร์ดเสนอทีม': 'Draft storyboards to pitch to the team',
    'นำคอนเทนต์ที่มีกระแสมาปรับใช้ให้สอดคล้องกับแบรนด์': 'Adapt trending content to fit the brand',
    'ติดตามข้อมูลหลังบ้านทั้งด้านออแกนิคและยิงโฆษณา (ads)': 'Track backend analytics for both organic reach and paid ads',
    'จัดทำคลิปยาวและคลิปสั้น ทั้งสไตล์ youtube และ tiktok': 'Produce long-form and short-form clips in both YouTube and TikTok styles',
    'จัดองค์ประกอบของคลิปให้มีสไตล์เหมือนกันหรือไปในทิศทางเดียวกันตลอด': 'Keep clip composition and style consistent throughout',
    'จัดไฟและท่าทางของแบบ': 'Set up lighting and direct the model’s poses',
    'คิดไอเดียและท่าโพส': 'Come up with ideas and poses',
    'จัดแสง องค์ประกอบ พร็อพ สำหรับถ่ายทำคลิปยาว youtube': 'Set up lighting, composition and props for long-form YouTube shoots',
    'เก็บภาพบรรยากาศและเบื้องหลังขณะถ่ายทำ': 'Capture atmosphere and behind-the-scenes footage on set',
    'คุมหน้าจอไลฟ์สตรีมและตัดสลับภาพหลายมุมมอง': 'Operate the livestream screen and switch between multiple camera angles',
    'เช็คเสียง ไมค์ และอุปกรณ์ต่างๆ สำหรับไลฟ์สตรีมสด': 'Check audio, mics and equipment for live streams',
    'สแตนด์บายและแก้ไขปัญหาเฉพาะหน้า เช่น ไมค์ดับ ช็อต': 'Stand by and fix problems on the spot, e.g. mic problems or no sound',
    'คณะนิเทศศาสตร์ เอกมัลติมีเดีย': 'Faculty of Communication Arts,\nMultimedia major',
    'เกียรตินิยม - จบการศึกษา 2025': 'Graduated with honors 2025',
    'ลาดพร้าว 12 กรุงเทพมหานคร': 'Lat Phrao 12, Bangkok',
    'Side work · งานเสริม': 'Side work',
    'รับไฟล์ ตั้งชื่อ สำรองข้อมูล': 'Receive the files, name them and back everything up.',
    'คัดภาพ คัดช็อตที่ดีที่สุด': 'Cull the frames and pick the best shots.',
    'ปรับสี โทน และรีทัช': 'Adjust colour and tone, then retouch.',
    'ส่งไฟล์ตามขนาดและแพลตฟอร์มที่ต้องการ': 'Deliver files in the sizes and formats each platform needs.',
    'ผู้ช่วยตากล้อง': 'Camera assistant', 'โลเคชัน': 'Location', 'นักแสดง': 'Actor',
    'Creative writing': 'Creative writing',
    '· หนังสั้นประกวดตอนมหาวิทยาลัย': '· A short film made for a university competition',
    '· ความทรงจำที่ปวดร้าวจนก่อกำเนิดบุคลิกใหม่': '· A painful memory that gives birth to a new personality',
    '· หนังสั้นถ่ายแบบจำกัดเวลา 3 ชั่วโมง': '· A short film shot within a 3-hour limit',
    '· การดวลกันของเซียนพนัน': '· A duel between gambling masters',
    '· สอนนักเรียนมัธยมทำหนัง ทั้งการแสดงและการใช้อุปกรณ์': '· Taught high-school students filmmaking, from acting to using the equipment',
    '· การเดินตามความฝัน': '· Following a dream',
    'ประสบการณ์ทำอีเวนต์': 'Event experience',
    'ตำแหน่ง': 'Position',
    'ประสานงานระหว่างลูกค้าและผู้จัด': 'Coordinated between the client and the organizers',
    'ดูแลโปรแกรมหลังบ้าน': 'Looked after the back-office program',
    'คอยตอบปัญหาลูกค้าและหาทางแก้ไข': 'Answered client questions and found solutions',
    'ถามคำถาม สัมภาษณ์ผู้ชมข้างสนาม': 'Asked questions and interviewed spectators courtside',
    'ถ่ายคลิปสำหรับไปตัดต่อทำสื่อออนไลน์': 'Shot clips to be edited into online content',
    'ประสบการณ์เป็นวิทยากรและผู้ช่วยวิทยากร': 'Experience as a lecturer and assistant lecturer',
    'วิทยาลัยอาชีวศึกษาสระบุรี': 'Saraburi Vocational College',
    'กิจกรรมนักศึกษาทุน 2024': 'Scholarship students’ activity 2024',
    'ให้คำปรึกษาและไกด์เกี่ยวกับกระบวนการทางการถ่ายทำ': 'Advised and guided students through the filming process',
    'สอนวิธีคิดและคอยกำกับขณะจัดทำสื่อ': 'Taught how to think about content and directed while they produced it',
    'โรงเรียนสระบุรีวิทยาคม': 'Saraburi Wittayakhom School',
    'กิจกรรมนอกหลักสูตร 2023': 'Extracurricular activity 2023',
    'อภิปรายเกี่ยวกับการเรียนการสอน และทุนการศึกษา': 'Led a discussion on teaching and learning, and on scholarships',
    'จัดกิจกรรมตอบคำถามชิงของรางวัล': 'Ran a quiz activity with prizes',
    'จัดหา KOL และครีเอเตอร์ให้ตรงกับแบรนด์และงบประมาณ พร้อมประสานงานจนจบแคมเปญ': 'Finding KOLs and creators that fit the brand and the budget, and coordinating until the campaign ends.',
    'ค้นหาอินฟลูเอนเซอร์ที่เหมาะสมกับงาน และจัดทำพรีเซนต์สำหรับนำเสนอบริษัท': 'Searched for influencers suited to the job and prepared presentations for the company',
    'จัดทำรีพอร์ตหลังจบแคมเปญเกี่ยวกับสินค้า': 'Prepared post-campaign reports on the products',
    'ทำจ่ายตามรอบแก่อินฟลูเอนเซอร์แต่ละคน': 'Handled payments to each influencer on schedule',
    'กดปุ่มศิลปินเพื่อดูผลงานแยกตามศิลปิน หรือสลับโหมดสีเพื่อดูแยกภาพสี/ขาวดำ': 'Tap Artist to browse by artist, or switch Color mode to split the photos into color and black & white.',
    'ภาพบุคคล เบื้องหลัง และช่วงเวลาระหว่างงาน รวมไว้ด้วยกัน': 'Portraits, behind the scenes and in-between moments, all in one place.',
    'ศิลปินที่ได้ร่วมงานด้วย ใช้ชื่อเดียวกับ Instagram กดชื่อหรือปุ่มเพื่อไปที่โปรไฟล์ หรือกดภาพเพื่อดูผลงาน': 'Artists I have worked with, named as on Instagram. Tap a name or button to open the profile, or tap a photo to view the work.',
    'ปี 2026 @cosdent': '2026 @cosdent',
    'กำลังเล่น': 'Playing', 'หยุดเพลงแล้ว': 'Paused', 'พร้อมเล่น': 'Ready',
    'กด Play เพื่อเริ่มเพลง (เบราว์เซอร์บล็อก autoplay)': 'Press Play to start the music (the browser blocked autoplay)',
    'ไฟล์เพลงไม่พบ — ตรวจสอบไฟล์ในโฟลเดอร์ audio': 'Music file not found',
    /* KOLs case study — English */
    'ขั้นตอนการทำงานร่วมกับ Influencer ตั้งแต่ทำความเข้าใจตัวตน วางแนวคิดคอนเทนต์ ไปจนถึงบรีฟและกำหนดทิศทางการผลิต': 'Managing influencer collaborations from understanding each creator to developing content ideas, briefing, and guiding production.',
    'บทบาท · Digital Marketing': 'ROLE · DIGITAL MARKETING',
    'วางแผน · ครีเอทีฟ · ประสานงาน': 'STRATEGY · CREATIVE · COORDINATION',
    'ภาพ Prang & Fah จากพอร์ตโฟลิโอ': 'Prang & Fah portfolio image',
    'ขั้นตอนการทำงาน': 'Workflow',
    'ประสบการณ์ที่เกี่ยวข้อง': 'Relevant Experience',
    'เริ่มจากคน': 'Start with people',
    'ก่อนคิดคอนเทนต์': 'before the content',
    'ดูแลกระบวนการทำงานร่วมกับ Influencer ตั้งแต่ทำความเข้าใจความต้องการ วางแนวคิดคอนเทนต์ ไปจนถึงบรีฟและประสานงานการผลิตสื่อ ให้สอดคล้องกับตัวตนของ Influencer และเป้าหมายทางการตลาดของแบรนด์': 'Manage influencer collaborations from understanding their needs to developing content concepts, briefing, and coordinating production—aligning each collaboration with the creator’s identity and the brand’s marketing goals.',
    'ดูแลการทำงานร่วมกับ Influencer ตั้งแต่ทำความเข้าใจตัวตนและความต้องการ ไปจนถึงวางแนวทางคอนเทนต์และกำกับทิศทางภาพ เพื่อเชื่อมเสียงของ Creator เข้ากับเป้าหมายของแบรนด์': 'Manage influencer collaborations from understanding each creator’s identity and needs to shaping content direction and visual approach, connecting the creator’s voice with the brand’s goals.',
    'เริ่มจากการรับฟังความต้องการ ปัญหา และผลลัพธ์ที่ Influencer คาดหวัง วิเคราะห์ไลฟ์สไตล์และรูปแบบคอนเทนต์ ก่อนพัฒนาแนวคิดที่เหมาะกับแต่ละคน แยกเป้าหมาย Paid Media และ Organic Content ให้ชัดเจน แล้วสื่อสารบรีฟและประสานงานการผลิตให้ทุกฝ่ายเห็นภาพเดียวกัน': 'Start by understanding each influencer’s needs, challenges, and expected outcomes. Analyse their lifestyle and content style, develop an approach that fits, distinguish paid media from organic content goals, then brief and coordinate production so everyone is aligned.',
    'พูดคุยเพื่อเข้าใจความต้องการ ปัญหา ความกังวล และผลลัพธ์ที่คาดหวัง พร้อมวิเคราะห์ไลฟ์สไตล์และบุคลิกก่อนเริ่มวางแนวคิดคอนเทนต์': 'Discuss needs, challenges, concerns, and expected outcomes, then analyse each influencer’s lifestyle and personality before developing content ideas.',
    'คิดไอเดียร่วมกับทีมให้เข้ากับตัวตนของ Influencer และเป้าหมายของแบรนด์ โดยแยกแนวทางตามวัตถุประสงค์ของคอนเทนต์': 'Develop ideas with the team that fit the influencer’s identity and the brand’s goals, tailoring the approach to each content objective.',
    'คอนเทนต์สำหรับโฆษณา': 'Paid advertising content',
    'สื่อสารจุดเด่นของแบรนด์และสินค้าให้ชัดเจน โดยคำนึงถึงเป้าหมายแคมเปญและการกระตุ้นยอดขาย': 'Communicate the brand and product benefits clearly, with campaign goals and sales conversion in mind.',
    'คอนเทนต์บนช่องทางของ Creator': 'Content for the creator’s own channels',
    'เล่าเรื่องให้เข้ากับบุคลิกและวิธีสื่อสารของ Influencer เพื่อให้แบรนด์อยู่ในคอนเทนต์อย่างเป็นธรรมชาติ': 'Tell the story in a way that fits the influencer’s personality and communication style, integrating the brand naturally.',
    'จัดทำบรีฟให้ชัดเจน ทั้งแนวคิด เนื้อหา เงื่อนไข และรายละเอียดการผลิต พร้อมประสานงานกับ Influencer และทีมที่เกี่ยวข้องตลอดกระบวนการ': 'Prepare clear briefs covering the concept, content, requirements, and production details, then coordinate with influencers and relevant teams throughout the process.',
    'รวบรวม Reference กำหนด Mood & Tone และประสานเรื่องท่าทาง การโพส และองค์ประกอบภาพ เพื่อให้ภาพที่ผลิตออกมาสอดคล้องกับคอนเซปต์และภาพลักษณ์ของแบรนด์': 'Gather references, define the mood and tone, and coordinate posing and composition to ensure the final visuals align with the concept and brand image.',
    'ตัวอย่างการทำความเข้าใจ Influencer': 'Example: influencer research and insight',
    'ตัวอย่างการบรีฟและประสานงาน': 'Example: briefing and coordination',
    'ตัวอย่าง Reference และ Mood & Tone': 'Example: visual references and mood & tone',
    'วางแผนการสร้างคอนเทนต์ ให้สอดคล้องกับอินฟลูเอ็นเซอร์แต่ละคน': 'Plan content tailored to each influencer.',
    'วางสตอรี่บอร์ดเสนอทีม': 'Develop storyboards to present to the team.',
    'นำคอนเทนต์ที่มีกระแสมาปรับใช้ให้สอดคล้องกับแบรนด์': 'Adapt trending content to fit the brand.',
    'ติดตามข้อมูลหลังบ้านทั้งด้านออแกนิคและยิงโฆษณา (ads)': 'Monitor analytics for organic content and paid ads.',
    'บริหารจัดการประสานงานและคัดเลือก Influencer': 'Coordinate projects and select suitable influencers.',
    'รวบรวมและจัดทำข้อมูล Influencer เพื่อใช้ในการวางแผนคอนเทนต์และประสานงานการผลิตงาน': 'Compile influencer profiles to support content planning and production coordination.',
    'ค้นหา Influencer ที่เหมาะสมกับแต่ละงาน และจัดทำพรีเซนเทชันเพื่อนำเสนอบริษัท': 'Identify suitable influencers for each project and prepare presentations for internal review.',
    'จัดทำรีพอร์ตสินค้าและผลลัพธ์หลังจบแคมเปญ': 'Prepare product and performance reports after each campaign.',
    'ประสานงานการจ่ายค่าตอบแทนให้ Influencer ตามรอบ': 'Coordinate influencer payments according to schedule.',
    'ฝึกงาน': 'Internship'
  };
  const TH = {
    'Graphics': 'กราฟิก',
    'View KOLs': 'ดูหน้า KOLs',
    'Influencer collaboration': 'การทำงานร่วมกับ Influencer',
    'Professional skills': 'ทักษะวิชาชีพ',
    'Personal skills': 'ทักษะส่วนบุคคล',
    'July – October 2024 (Internship)': 'กรกฎาคม – ตุลาคม 2024 (Internship)',
    'Product': 'ถ่ายสินค้า',
    'Monitor': 'มอนิเตอร์จอ',
    'Influencer sourcing': 'จัดหาอินฟลูเอนเซอร์',
    'Video': 'วิดีโอ', 'Videography': 'วิดีโอ', 'Videographer': 'วิดีโอ', 'Video footage shot on wide and tight cameras, in vertical and horizontal formats, used to make both short-form and long-form clips.': 'ฟุตเทจวิดีโอที่ถ่าย กล้องกว้าง กล้องแคบ แนวตั้ง และแนวนอน ที่ใช้ในการทำคลิปวิดีโอสำหรับคลิปสั้นและคลิปยาว',
    'Every clip is lit on location, adapted to the time available and the suitability of the space.': 'ทุกคลิปมีการจัดแสงตามหน้างานทุกครั้ง ตามระยะเวลา และความเหมาะสมของสถานที่', 'Now showing': 'กำลังแสดง', 'Open on YouTube': 'เปิดใน YouTube', 'Open on TikTok': 'เปิดใน TikTok',
    'Home': 'หน้าแรก', 'Info': 'ข้อมูล', 'Editor': 'ตัดต่อ', 'Photographer': 'ถ่ายภาพ', 'Photo': 'ภาพ', 'Other': 'อื่นๆ', 'Contact': 'ติดต่อ',
    'Hello, I’m': 'สวัสดี ผมคือ', 'Nickname · Simpfolk': 'ชื่อเล่น · ซิมโฟล์ค', 'Nutchanon Pumduang': 'ณัฐชนน พุ่มดวง',
    'Content Creator, Digital Marketing': 'คอนเทนต์ครีเอเตอร์ , การตลาดออนไลน์',
    'Digital Marketing': 'การตลาดออนไลน์',
    'Coordinator & Influencer Sourcing': 'ผู้ประสานงานและจัดหาอินฟลูเอนเซอร์',
    'Full resume': 'ดูเรซูเม่ฉบับเต็ม', 'Photography': 'การถ่ายภาพ', 'View all photos': 'ดูภาพทั้งหมด',
    'Video edits: A-roll, storytelling and transition.': 'ตัดต่อวิดีโอ: A-roll, Storytelling และ Transition', 'View all edits': 'ดูงานตัดต่อทั้งหมด',
    'Email': 'อีเมล', 'Copy email': 'คัดลอกอีเมล', 'Send email': 'ส่งอีเมล',
    'Copy ID': 'คัดลอกไอดี', 'Add on LINE': 'เพิ่มเพื่อนใน LINE', 'Tel': 'โทร', 'Copy number': 'คัดลอกเบอร์', 'Call': 'โทรออก',
    'Copied': 'คัดลอกแล้ว', 'Press Ctrl/Cmd + C': 'กด Ctrl/Cmd + C',
    '© 2026 Simpfolk. All photographs belong to the photographer.': '© 2026 Simpfolk ภาพถ่ายทั้งหมดเป็นลิขสิทธิ์ของช่างภาพ',
    'Back to top ↑': 'กลับขึ้นบน ↑', 'Record': 'แผ่นเสียง', 'Close ×': 'ปิด ×',
    'Now playing': 'กำลังเล่น', '▶ Play': '▶ เล่น', 'Ⅱ Pause': 'Ⅱ หยุด', 'VOL': 'เสียง', 'Trying to start music…': 'กำลังเริ่มเพลง…',
    'Resume': 'เรซูเม่', 'Education': 'การศึกษา', 'Experience': 'ประสบการณ์', 'Skills': 'ทักษะ',
    '2025 – Now': '2025 – ปัจจุบัน', 'July – October 2024': 'กรกฎาคม – ตุลาคม 2024',
    
    'Side work · งานเสริม': 'งานเสริม', 'Creative': 'ครีเอทีฟ', 'Graphic': 'กราฟิก',
    'Portrait': 'ถ่ายภาพบุคคล', 'Candid': 'ถ่ายบรรยากาศและเบื้องหลัง', 'Studio lighting': 'จัดแสง', 'Production': 'ถ่ายโปรดักชัน',
    'Streaming': 'สตรีมมิง', 'Switcher': 'ผู้ควบคุมการสลับภาพ', 'Sound Engineer': 'เจ้าหน้าที่เทคนิคเสียง', 'Moderator': 'โมเดอเรเตอร์',
    'Software': 'ซอฟต์แวร์', 'Equipment': 'อุปกรณ์',
    'Explore the work': 'ดูผลงาน', 'Retouch, grade, cut': 'รีทัช เกรดสี ตัดต่อ', 'Artists & portraits': 'ศิลปินและภาพบุคคล', 'Events & workshops': 'อีเวนต์และเวิร์กชอป',
    'Video edits': 'งานตัดต่อวิดีโอ',
    'Workflow': 'ขั้นตอนการทำงาน', 'Ingest': 'นำเข้าไฟล์', 'Cull': 'คัดเลือก', 'Grade': 'เกรดสี', 'Deliver': 'ส่งมอบ',
    'Before / After': 'ก่อน / หลัง', 'Before': 'ก่อน', 'After': 'หลัง',
    'Short films': 'หนังสั้น', 'Detail': 'รายละเอียด', 'Concept': 'แนวคิด', 'Creative writing': 'งานเขียนเชิงสร้างสรรค์',
    'Events': 'อีเวนต์', 'Workshop': 'เวิร์กชอป', 'KOL Sourcing': 'จัดหา KOL', 'Freelance': 'ฟรีแลนซ์',
    'Staff, Coordinator': 'สตาฟ, ผู้ประสานงาน', 'Content Creator': 'ครีเอเตอร์คอนเทนต์', 'Assistant Lecturer': 'ผู้ช่วยวิทยากร', 'Lecturer': 'วิทยากร',
    'September 2025': 'กันยายน 2025', 'July 2024': 'กรกฎาคม 2024',
    'Have an event or a campaign brief?': 'มีอีเวนต์หรือบรีฟแคมเปญหรือเปล่า?',
    'Send the date, place and goal. We’ll reply with a plan.': 'ส่งวันที่ สถานที่ และเป้าหมายมาได้เลย แล้วผมจะตอบกลับพร้อมแผนงาน',
    'Frames,': 'ทุกเฟรม', 'on record.': 'ถูกบันทึกไว้', 'Artist': 'ศิลปิน', 'Artists': 'ศิลปิน', 'Photos': 'ภาพถ่าย', 'All': 'ทั้งหมด', 'Color mode': 'โหมดสี',
    'Scroll to frames': 'เลื่อนดูภาพ', 'Color': 'สี', 'B&W': 'ขาวดำ', 'Black & White': 'ขาวดำ',
    'Red sweeps, denim, white backdrops and silhouettes cut out by a single light.': 'โทนแดง ยีนส์ ฉากหลังสีขาว และเงาที่ถูกตัดด้วยแสงเดียว',
    'Tuxedos, spotlights and long shadows. Contrast first, grain left in.': 'ทักซิโด้ สปอตไลต์ และเงายาว เน้นคอนทราสต์และเก็บเม็ดเกรนไว้',
    'Main': 'เมนูหลัก', 'Open photographer page': 'เปิดหน้าถ่ายภาพ', 'Record slideshow': 'สไลด์โชว์แผ่นเสียง', 'Photo viewer': 'ตัวดูภาพ',
    'Close viewer': 'ปิดตัวดูภาพ', 'Previous photo': 'ภาพก่อนหน้า', 'Next photo': 'ภาพถัดไป', 'Music player': 'ตัวเล่นเพลง',
    'Play music': 'เล่นเพลง', 'Pause music': 'หยุดเพลง', 'Music volume': 'ระดับเสียงเพลง', 'Sections': 'ส่วนต่างๆ', 'View mode': 'โหมดการดู', 'Language': 'ภาษา'
  };
  const RULES = {
    en: [
      [/^(.+) · ปี 2026 @cosdent$/, (m) => `${m[1]} · 2026 @cosdent`]
    ],
    th: [
      [/^(\d+) frames?$/, (m) => `${m[1]} ภาพ`],
      [/^Color (\d+)$/, (m) => `สี ${m[1]}`], [/^B&W (\d+)$/, (m) => `ขาวดำ ${m[1]}`], [/^Photos (\d+)$/, (m) => `ภาพ ${m[1]}`],
      [/^Record (\d+) \/ (\d+)$/, (m) => `แผ่นที่ ${m[1]} / ${m[2]}`],
      [/^Artist · (\d+) frames?$/, (m) => `ศิลปิน · ${m[1]} ภาพ`],
      [/^· (\d+) \/ (\d+) · (.+)$/, (m, t) => `· ${m[1]} / ${m[2]} · ${t(m[3])}`],
      [/^Open frame (\d+) of (.+)$/, (m) => `เปิดภาพที่ ${m[1]} ของ ${m[2]}`],
      [/^Play slideshow: (.+)$/, (m, t) => `เล่นสไลด์โชว์: ${t(m[1])}`],
      [/^Open (.+) frames$/, (m, t) => `เปิดภาพ ${t(m[1])}`],
      [/^(\d+) years old$/, (m) => `อายุ ${m[1]} ปี`],
      [/^Open (A-roll|Storytelling|Transition) (\d+)$/, (m) => `เปิด ${m[1]} ${m[2]}`],
      [/^Play (A-roll|Storytelling|Transition) (\d+)$/, (m) => `เล่น ${m[1]} ${m[2]}`],
      [/^Open @(.+)$/, (m) => `เปิด @${m[1]}`],
      [/^Edit reel · (.+)$/, (m) => `รีลตัดต่อ · ${m[1]}`]
    ]
  };
  let lang = 'en';
  const dict = () => (lang === 'th' ? TH : EN);
  function tr(s) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    const core = m[2];
    if (!core) return s;
    const d = dict();
    let out = Object.prototype.hasOwnProperty.call(d, core) ? d[core] : null;
    if (out === null) {
      for (const [re, fn] of RULES[lang]) { const r = re.exec(core); if (r) { out = fn(r, c => { const x = tr(c); return x; }); break; } }
    }
    return out === null ? s : m[1] + out + m[3];
  }
  const TXT = new WeakMap(), ATT = new WeakMap();
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|IFRAME|NOSCRIPT)$/;
  const ATTRS = ['aria-label', 'title'];
  const skipEl = el => !el || SKIP.test(el.tagName) || (el.closest && el.closest('[translate="no"]'));
  function doText(n) {
    if (skipEl(n.parentElement)) return;
    const rec = TXT.get(n);
    const orig = rec && n.nodeValue === rec.shown ? rec.orig : n.nodeValue;
    const out = tr(orig);
    if (out !== n.nodeValue) n.nodeValue = out;
    TXT.set(n, { orig, shown: out });
  }
  function doAttrs(el) {
    if (skipEl(el)) return;
    let rec = ATT.get(el); if (!rec) { rec = {}; ATT.set(el, rec); }
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a), r = rec[a];
      const orig = r && cur === r.shown ? r.orig : cur;
      const out = tr(orig);
      if (out !== cur) el.setAttribute(a, out);
      rec[a] = { orig, shown: out };
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    if (skipEl(root)) return;
    doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else if (n.hasAttribute('aria-label') || n.hasAttribute('title')) doAttrs(n); }
  }
  const mo = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
      else m.addedNodes.forEach(walk);
    }
  });
  function setLang(l, save) {
    lang = l === 'th' ? 'th' : 'en';
    document.documentElement.lang = lang;
    if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    walk(document.body);
    document.dispatchEvent(new Event('langchange'));
  }
  let stored = null; try { stored = localStorage.getItem('lang'); } catch (e) {}
  const initial = stored === 'th' || stored === 'en' ? stored : ((navigator.language || '').toLowerCase().startsWith('th') ? 'th' : 'en');
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang, true); });
  setLang(initial, false);
  mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  window.SITE_LANG = { set: l => setLang(l, true), get: () => lang };
})();
