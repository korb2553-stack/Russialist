export type AnimalType =
  | 'dog'
  | 'cat'
  | 'tiger'
  | 'monkey'
  | 'lion'
  | 'panda'
  | 'bear'
  | 'polar_bear'
  | 'rabbit'
  | 'fox'
  | 'wolf'
  | 'raccoon'
  | 'koala'
  | 'sloth'
  | 'squirrel'
  | 'hamster'
  | 'hedgehog'
  | 'pig'
  | 'cow'
  | 'sheep'
  | 'deer'
  | 'unicorn'
  | 'dragon'
  | 'dino'
  | 'penguin'
  | 'owl'
  | 'chick'
  | 'duck'
  | 'frog'
  | 'turtle'
  | 'octopus'
  | 'shark'
  | 'bee'
  | 'butterfly'
  | 'ghost'
  | 'alien';

export type PetOutfitId =
  | 'none'
  // 1. หมวก & ศีรษะ (22)
  | 'crown_gold'
  | 'tiara_princess'
  | 'witch_hat'
  | 'wizard_hat'
  | 'cowboy_hat'
  | 'pirate_hat'
  | 'chef_hat'
  | 'santa_hat'
  | 'party_hat'
  | 'baseball_cap'
  | 'beanie_knit'
  | 'astronaut_helmet'
  | 'viking_helmet'
  | 'frog_hood'
  | 'bunny_ears_band'
  | 'cat_ears_band'
  | 'gaming_headset'
  | 'giant_bow'
  | 'flower_clip'
  | 'angel_halo'
  | 'devil_horns'
  | 'sprout_leaf'
  // 2. เสื้อผ้า & คอสเพลย์ (26)
  | 'tuxedo'
  | 'maid_dress'
  | 'seifuku'
  | 'sailor_suit'
  | 'kimono'
  | 'yukata_blue'
  | 'ninja_suit'
  | 'samurai_armor'
  | 'knight_armor'
  | 'superhero_cape'
  | 'vampire_cape'
  | 'street_hoodie'
  | 'varsity_jacket'
  | 'cozy_sweater'
  | 'denim_overalls'
  | 'hawaiian_shirt'
  | 'doctor_coat'
  | 'police_uniform'
  | 'firefighter'
  | 'chef_apron'
  | 'prison_stripes'
  | 'cheerleader'
  | 'bee_costume'
  | 'strawberry_suit'
  | 'dino_onesie'
  | 'shark_onesie'
  // 3. แว่นตา & หน้ากาก (12)
  | 'thug_glasses'
  | 'round_glasses'
  | 'heart_glasses'
  | 'star_glasses'
  | 'cyber_visor'
  | 'vr_headset'
  | 'pirate_eyepatch'
  | 'monocle'
  | 'face_mask'
  | 'kitsune_mask'
  | 'clown_nose'
  | 'blush_stickers'
  // 4. ปลอกคอ & ผ้าพันคอ (10)
  | 'red_scarf'
  | 'striped_scarf'
  | 'bell_collar'
  | 'punk_collar'
  | 'heart_collar'
  | 'business_tie'
  | 'bowtie_red'
  | 'gold_chain'
  | 'pearl_necklace'
  | 'lei_flowers'
  // 5. ปีก อาวุธ & ของถือ (10)
  | 'angel_wings'
  | 'bat_wings'
  | 'fairy_wings'
  | 'jetpack'
  | 'katana_back'
  | 'magic_wand'
  | 'trident_gold'
  | 'boba_tea'
  | 'gamepad_item'
  | 'balloon_red';

export type PatrolMode = 'around' | 'sides' | 'top-bottom';

export interface MemberPet {
  enabled: boolean;
  animal: AnimalType;
  color: string;
  outfit: PetOutfitId;
  name: string;
  quote: string;
  patrolMode: PatrolMode;
  speed: number;
}

export const DEFAULT_MEMBER_PET: MemberPet = {
  enabled: false,
  animal: 'cat',
  color: '#f97316',
  outfit: 'none',
  name: '',
  quote: '',
  patrolMode: 'around',
  speed: 38,
};

export interface Member {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  themeColor: string;
  useGradientName?: boolean;
  gameUid?: string;
  joinedAt?: string;
  pet: MemberPet;
}

export const ANIMALS_LIST: Array<{
  id: AnimalType;
  label: string;
  defaultColor: string;
  defaultQuote: string;
}> = [
  { id: 'dog', label: 'หมา', defaultColor: '#f59e0b', defaultQuote: 'โฮ่ง! พร้อมลุยเสมอครับ!' },
  { id: 'cat', label: 'แมว', defaultColor: '#3f3f46', defaultQuote: 'เมี๊ยว~ อย่าลืมพักผ่อนนะ' },
  { id: 'tiger', label: 'เสือ', defaultColor: '#f97316', defaultQuote: 'โฮก! เจ้าป่ามาคุมการ์ดแล้ว' },
  { id: 'monkey', label: 'ลิง', defaultColor: '#92400e', defaultQuote: 'เจี๊ยกๆ มีกล้วยไหม?' },
  { id: 'lion', label: 'สิงโต', defaultColor: '#eab308', defaultQuote: 'คำราม! ราชาแห่งทุ่งหญ้า' },
  { id: 'panda', label: 'หมีแพนด้า', defaultColor: '#f4f4f5', defaultQuote: 'งั่มไผ่แป๊บนะ~' },
  { id: 'bear', label: 'หมี', defaultColor: '#78350f', defaultQuote: 'กอดอุ่นๆ ไหมครับ?' },
  { id: 'polar_bear', label: 'หมีขั้วโลก', defaultColor: '#e2e8f0', defaultQuote: 'หนาวจัง ขอยืมผ้าห่มหน่อย' },
  { id: 'rabbit', label: 'กระต่าย', defaultColor: '#fbcfe8', defaultQuote: 'ดุ๊กดิ๊กๆ มีแครอทไหม?' },
  { id: 'fox', label: 'จิ้งจอก', defaultColor: '#ea580c', defaultQuote: 'ฟ็อกซ์~ ยินดีที่ได้รู้จัก' },
  { id: 'wolf', label: 'หมาป่า', defaultColor: '#64748b', defaultQuote: 'บรู๊ววว~ คืนนี้พระจันทร์เต็มดวง' },
  { id: 'raccoon', label: 'แรคคูน', defaultColor: '#71717a', defaultQuote: 'ขอค้นกระเป๋าหน่อยนะ!' },
  { id: 'koala', label: 'โคอาล่า', defaultColor: '#94a3b8', defaultQuote: 'หาววว~ ขอนอนเกาะขอบการ์ดแป๊บ' },
  { id: 'sloth', label: 'สลอธ', defaultColor: '#a8a29e', defaultQuote: 'ค่อย... เป็น... ค่อย... ไป...' },
  { id: 'squirrel', label: 'กระรอก', defaultColor: '#b45309', defaultQuote: 'เก็บลูกโอ๊กไว้เพียบเลย!' },
  { id: 'hamster', label: 'แฮมสเตอร์', defaultColor: '#fdba74', defaultQuote: 'จี๊ดๆ แก้มตุ่ยเต็มไปด้วยเมล็ดทานตะวัน' },
  { id: 'hedgehog', label: 'เม่นแคระ', defaultColor: '#a16207', defaultQuote: 'ระวังหนามนะ แต่ใจดีมาก!' },
  { id: 'pig', label: 'หมู', defaultColor: '#f9a8d4', defaultQuote: 'อู๊ดๆ หิวข้าวแล้ว!' },
  { id: 'cow', label: 'วัว', defaultColor: '#f8fafc', defaultQuote: 'มอออ~ ดื่มนมสดไหม?' },
  { id: 'sheep', label: 'แกะ', defaultColor: '#fef9c3', defaultQuote: 'แบะๆ ขนนุ่มนิ่มสุดๆ' },
  { id: 'deer', label: 'กวาง', defaultColor: '#d97706', defaultQuote: 'สวัสดีจากป่าลึก~' },
  { id: 'unicorn', label: 'ยูนิคอร์น', defaultColor: '#f5d0fe', defaultQuote: 'เสกเวทมนตร์วิ้งๆ ✨' },
  { id: 'dragon', label: 'มังกร', defaultColor: '#10b981', defaultQuote: 'แฮ่! ระวังโดนพ่นไฟใส่นะ' },
  { id: 'dino', label: 'ไดโนเสาร์', defaultColor: '#22c55e', defaultQuote: 'กรรรรร! ทีเร็กซ์ตัวจิ๋ว' },
  { id: 'penguin', label: 'เพนกวิน', defaultColor: '#1e293b', defaultQuote: 'เดินเตาะแตะ~ 🐧' },
  { id: 'owl', label: 'นกฮูก', defaultColor: '#854d0e', defaultQuote: 'ฮูก~ นอนดึกเหมือนกันเหรอ?' },
  { id: 'chick', label: 'ลูกเจี๊ยบ', defaultColor: '#fde047', defaultQuote: 'เจี๊ยบๆ เพิ่งฟักออกจากไข่!' },
  { id: 'duck', label: 'เป็ด', defaultColor: '#facc15', defaultQuote: 'ก้าบๆ ไปว่ายน้ำกัน!' },
  { id: 'frog', label: 'กบ', defaultColor: '#4ade80', defaultQuote: 'อ๊บๆ ฝนจะตกแล้ว!' },
  { id: 'turtle', label: 'เต่า', defaultColor: '#15803d', defaultQuote: 'ช้าแต่ชัวร์นะจ๊ะ' },
  { id: 'octopus', label: 'ปลาหมึก', defaultColor: '#f43f5e', defaultQuote: 'บุ๋งๆ มีตั้ง 8 หนวดแหนะ' },
  { id: 'shark', label: 'ฉลาม', defaultColor: '#38bdf8', defaultQuote: 'แง่มๆ ฉลามบุกการ์ด!' },
  { id: 'bee', label: 'ผึ้ง', defaultColor: '#eab308', defaultQuote: 'หึ่งๆ ขยันทำงานสุดๆ' },
  { id: 'butterfly', label: 'ผีเสื้อ', defaultColor: '#c084fc', defaultQuote: 'บินโฉบไปรอบๆ การ์ด~' },
  { id: 'ghost', label: 'น้องผี', defaultColor: '#e2e8f0', defaultQuote: 'แบร่~ ตกใจล่ะสิ!' },
  { id: 'alien', label: 'เอเลี่ยน', defaultColor: '#a3e635', defaultQuote: 'บี๊บๆ มาจากดาวอังคาร 🛸' },
];

export const PET_COLORS_LIST: Array<{ name: string; hex: string }> = [
  { name: 'ส้มชาไทย', hex: '#f97316' },
  { name: 'เหลืองทอง', hex: '#eab308' },
  { name: 'เหลืองพาสเทล', hex: '#fef08a' },
  { name: 'ดำชาร์โคล', hex: '#27272a' },
  { name: 'ขาวครีม', hex: '#f4f4f5' },
  { name: 'น้ำตาลช็อกโกแลต', hex: '#78350f' },
  { name: 'น้ำตาลคาราเมล', hex: '#d97706' },
  { name: 'พีช', hex: '#fdba74' },
  { name: 'ชมพูพาสเทล', hex: '#f472b6' },
  { name: 'ชมพูซากุระ', hex: '#fbcfe8' },
  { name: 'โรสโกลด์', hex: '#fb7185' },
  { name: 'แดงทับทิม', hex: '#ef4444' },
  { name: 'แดงไวน์', hex: '#991b1b' },
  { name: 'ม่วงลาเวนเดอร์', hex: '#a855f7' },
  { name: 'ม่วงพาสเทล', hex: '#d8b4fe' },
  { name: 'คราม', hex: '#6366f1' },
  { name: 'ฟ้าเบบี้บลู', hex: '#38bdf8' },
  { name: 'น้ำเงินโคบอลต์', hex: '#2563eb' },
  { name: 'ฟ้าเทอร์ควอยซ์', hex: '#2dd4bf' },
  { name: 'เขียวมิ้นท์', hex: '#34d399' },
  { name: 'เขียวมัทฉะ', hex: '#4ade80' },
  { name: 'เขียวป่าไม้', hex: '#15803d' },
  { name: 'เขียวมะนาว', hex: '#a3e635' },
  { name: 'เทาเงิน', hex: '#94a3b8' },
];

export type OutfitCategory = 'all' | 'hat' | 'clothing' | 'eyewear' | 'neck' | 'back_item';

export const PET_OUTFITS_LIST: Array<{
  id: PetOutfitId;
  label: string;
  category: Exclude<OutfitCategory, 'all'>;
}> = [
  { id: 'none', label: 'ไม่ใส่ชุด (ธรรมชาติ)', category: 'clothing' },
  // 1. หมวก & ศีรษะ (22)
  { id: 'crown_gold', label: 'มงกุฎราชาทองคำ', category: 'hat' },
  { id: 'tiara_princess', label: 'มงกุฎเจ้าหญิงเพชร', category: 'hat' },
  { id: 'witch_hat', label: 'หมวกแม่มด', category: 'hat' },
  { id: 'wizard_hat', label: 'หมวกพ่อมดลายดาว', category: 'hat' },
  { id: 'cowboy_hat', label: 'หมวกคาวบอย', category: 'hat' },
  { id: 'pirate_hat', label: 'หมวกโจรสลัด', category: 'hat' },
  { id: 'chef_hat', label: 'หมวกเชฟทำครัว', category: 'hat' },
  { id: 'santa_hat', label: 'หมวกซานตาคลอส', category: 'hat' },
  { id: 'party_hat', label: 'หมวกปาร์ตี้', category: 'hat' },
  { id: 'baseball_cap', label: 'หมวกแก๊ปสตรีท', category: 'hat' },
  { id: 'beanie_knit', label: 'หมวกบีนนี่ไหมพรม', category: 'hat' },
  { id: 'astronaut_helmet', label: 'หมวกนักบินอวกาศ', category: 'hat' },
  { id: 'viking_helmet', label: 'หมวกไวกิ้งมีเขา', category: 'hat' },
  { id: 'frog_hood', label: 'หมวกฮู้ดกบเขียว', category: 'hat' },
  { id: 'bunny_ears_band', label: 'ที่คาดผมหูกระต่าย', category: 'hat' },
  { id: 'cat_ears_band', label: 'ที่คาดผมหูแมว', category: 'hat' },
  { id: 'gaming_headset', label: 'หูฟังเกมมิ่ง RGB', category: 'hat' },
  { id: 'giant_bow', label: 'โบว์แดงขนาดใหญ่', category: 'hat' },
  { id: 'flower_clip', label: 'ดอกชบาทัดหู', category: 'hat' },
  { id: 'angel_halo', label: 'วงแหวนนางฟ้า', category: 'hat' },
  { id: 'devil_horns', label: 'เขาปีศาจแดง', category: 'hat' },
  { id: 'sprout_leaf', label: 'ใบไม้งอกบนหัว', category: 'hat' },
  // 2. เสื้อผ้า & คอสเพลย์ (26)
  { id: 'tuxedo', label: 'ชุดสูททักซิโด้', category: 'clothing' },
  { id: 'maid_dress', label: 'ชุดเมดลูกไม้', category: 'clothing' },
  { id: 'seifuku', label: 'ชุดนักเรียนญี่ปุ่น', category: 'clothing' },
  { id: 'sailor_suit', label: 'ชุดกะลาสีเรือ', category: 'clothing' },
  { id: 'kimono', label: 'ชุดกิโมโนแดง', category: 'clothing' },
  { id: 'yukata_blue', label: 'ชุดยูกาตะสีคราม', category: 'clothing' },
  { id: 'ninja_suit', label: 'ชุดนินจาดำ', category: 'clothing' },
  { id: 'samurai_armor', label: 'ชุดเกราะซามูไร', category: 'clothing' },
  { id: 'knight_armor', label: 'ชุดเกราะอัศวินเหล็ก', category: 'clothing' },
  { id: 'superhero_cape', label: 'ผ้าคลุมซูเปอร์ฮีโร่', category: 'clothing' },
  { id: 'vampire_cape', label: 'ผ้าคลุมแวมไพร์', category: 'clothing' },
  { id: 'street_hoodie', label: 'เสื้อฮู้ดสตรีทม่วง', category: 'clothing' },
  { id: 'varsity_jacket', label: 'เสื้อแจ็คเก็ตเบสบอล', category: 'clothing' },
  { id: 'cozy_sweater', label: 'เสื้อกันหนาวไหมพรม', category: 'clothing' },
  { id: 'denim_overalls', label: 'ชุดเอี๊ยมยีนส์', category: 'clothing' },
  { id: 'hawaiian_shirt', label: 'เสื้อฮาวายลายดอก', category: 'clothing' },
  { id: 'doctor_coat', label: 'ชุดกาวน์คุณหมอ', category: 'clothing' },
  { id: 'police_uniform', label: 'ชุดเครื่องแบบตำรวจ', category: 'clothing' },
  { id: 'firefighter', label: 'ชุดนักดับเพลิง', category: 'clothing' },
  { id: 'chef_apron', label: 'ผ้ากันเปื้อนเชฟ', category: 'clothing' },
  { id: 'prison_stripes', label: 'ชุดนักโทษลายทาง', category: 'clothing' },
  { id: 'cheerleader', label: 'ชุดเชียร์ลีดเดอร์', category: 'clothing' },
  { id: 'bee_costume', label: 'ชุดคอสเพลย์ผึ้งน้อย', category: 'clothing' },
  { id: 'strawberry_suit', label: 'ชุดคอสเพลย์สตรอว์เบอร์รี', category: 'clothing' },
  { id: 'dino_onesie', label: 'ชุดนอนไดโนเสาร์', category: 'clothing' },
  { id: 'shark_onesie', label: 'ชุดนอนฉลามงับ', category: 'clothing' },
  // 3. แว่นตา & หน้ากาก (12)
  { id: 'thug_glasses', label: 'แว่นดำพิกเซล Thug Life', category: 'eyewear' },
  { id: 'round_glasses', label: 'แว่นตากลมแฮร์รี่', category: 'eyewear' },
  { id: 'heart_glasses', label: 'แว่นกันแดดรูปหัวใจ', category: 'eyewear' },
  { id: 'star_glasses', label: 'แว่นกันแดดรูปดาว', category: 'eyewear' },
  { id: 'cyber_visor', label: 'แว่นไซเบอร์พังก์นีออน', category: 'eyewear' },
  { id: 'vr_headset', label: 'แว่น VR โลกเสมือน', category: 'eyewear' },
  { id: 'pirate_eyepatch', label: 'ผ้าปิดตาโจรสลัด', category: 'eyewear' },
  { id: 'monocle', label: 'แว่นตาข้างเดียวผู้ดี', category: 'eyewear' },
  { id: 'face_mask', label: 'หน้ากากอนามัยขาว', category: 'eyewear' },
  { id: 'kitsune_mask', label: 'หน้ากากจิ้งจอกญี่ปุ่น', category: 'eyewear' },
  { id: 'clown_nose', label: 'จมูกแดงตัวตลก', category: 'eyewear' },
  { id: 'blush_stickers', label: 'สติกเกอร์แก้มแดงวิ้ง', category: 'eyewear' },
  // 4. ปลอกคอ & ผ้าพันคอ (10)
  { id: 'red_scarf', label: 'ผ้าพันคอไหมพรมแดง', category: 'neck' },
  { id: 'striped_scarf', label: 'ผ้าพันคอลายทาง', category: 'neck' },
  { id: 'bell_collar', label: 'ปลอกคอกระดิ่งทอง', category: 'neck' },
  { id: 'punk_collar', label: 'ปลอกคอหนามพังก์', category: 'neck' },
  { id: 'heart_collar', label: 'ปลอกคอจี้หัวใจชมพู', category: 'neck' },
  { id: 'business_tie', label: 'เนกไททำงาน', category: 'neck' },
  { id: 'bowtie_red', label: 'โบว์หูกระต่ายแดง', category: 'neck' },
  { id: 'gold_chain', label: 'สร้อยโซ่ทองคำแร็ปเปอร์', category: 'neck' },
  { id: 'pearl_necklace', label: 'สร้อยไข่มุกคุณหนู', category: 'neck' },
  { id: 'lei_flowers', label: 'พวงมาลัยดอกไม้ฮาวาย', category: 'neck' },
  // 5. ปีก อาวุธ & ของถือ (10)
  { id: 'angel_wings', label: 'ปีกนางฟ้าสีขาว', category: 'back_item' },
  { id: 'bat_wings', label: 'ปีกค้างคาวปีศาจ', category: 'back_item' },
  { id: 'fairy_wings', label: 'ปีกผีเสื้อแฟนตาซี', category: 'back_item' },
  { id: 'jetpack', label: 'เจ็ตแพ็กไอพ่น', category: 'back_item' },
  { id: 'katana_back', label: 'ดาบคาตานะสะพายหลัง', category: 'back_item' },
  { id: 'magic_wand', label: 'ไม้กายสิทธิ์ติดดาว', category: 'back_item' },
  { id: 'trident_gold', label: 'สามง่ามโพไซดอน', category: 'back_item' },
  { id: 'boba_tea', label: 'ชานมไข่มุกแก้วโปรด', category: 'back_item' },
  { id: 'gamepad_item', label: 'จอยเกมไร้สาย', category: 'back_item' },
  { id: 'balloon_red', label: 'ลูกโป่งแดงลอยฟ้า', category: 'back_item' },
];
