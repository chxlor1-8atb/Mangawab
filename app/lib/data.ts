export interface Manga {
    id: string;
    title: string;
    altTitle?: string;
    author?: string;
    description?: string;
    cover: string;
    rating: number;
    chapters: number;
    status: 'ongoing' | 'completed';
    isHot?: boolean;
    isNew?: boolean;
    genres: string[];
    views?: string;
    subscribers?: string;
    rank?: number;
    rankChange?: number;
}

export const allMangas: Manga[] = [
    {
        id: '1',
        title: 'ดาบพิฆาตอสูร',
        altTitle: 'Kimetsu no Yaiba',
        author: 'Koyoharu Gotouge',
        description: 'ในยุคไทโช คามาโดะ ทันจิโร่ เด็กหนุ่มผู้มีจิตใจดีงามและขยันขันแข็ง ต้องพบกับโศกนาฏกรรมเมื่อครอบครัวของเขาถูกอสูรฆ่าตาย และเนซึโกะ น้องสาวเพียงคนเดียวที่รอดชีวิตกลับกลายเป็นอสูร เพื่อช่วยให้น้องสาวกลับเป็นมนุษย์อีกครั้งและล้างแค้นให้ครอบครัว ทันจิโร่จึงตัดสินใจเข้าหน่วยพิฆาตอสูร',
        cover: '/placeholder-1.jpg',
        rating: 9.8,
        chapters: 205,
        status: 'completed',
        isHot: true,
        genres: ['แอ็คชั่น', 'ดราม่า', 'แฟนตาซี'],
        views: '2.5M',
        subscribers: '850K',
        rank: 1,
        rankChange: 0,
    },
    {
        id: '2',
        title: 'วันพีซ',
        altTitle: 'One Piece',
        author: 'Eiichiro Oda',
        description: 'มังกี้ ดี. ลูฟี่ เด็กหนุ่มผู้มีความฝันที่จะเป็นราชาโจรสลัด ออกเดินทางสู่ท้องทะเลกว้างใหญ่เพื่อตามหา "วันพีซ" สมบัติในตำนาน พร้อมกับพรรคพวกกลุ่มโจรสลัดหมวกฟาง',
        cover: '/placeholder-2.jpg',
        rating: 9.9,
        chapters: 1100,
        status: 'ongoing',
        isNew: true,
        genres: ['ผจญภัย', 'แอ็คชั่น', 'แฟนตาซี'],
        views: '5.2M',
        subscribers: '1.2M',
        rank: 2,
        rankChange: 0,
    },
    {
        id: '3',
        title: 'โตเกียว รีเวนเจอร์ส',
        altTitle: 'Tokyo Revengers',
        author: 'Ken Wakui',
        description: 'ฮานางากิ ทาเคมิจิ ชายหนุ่มวัย 26 ปีที่ชีวิตล้มเหลว ได้รับพลังในการย้อนเวลากลับไปเมื่อ 12 ปีก่อน เพื่อช่วยชีวิตอดีตแฟนสาวและเปลี่ยนแปลงโชคชะตาของแก๊งโตเกียวมันจิไค',
        cover: '/placeholder-3.jpg',
        rating: 9.2,
        chapters: 278,
        status: 'completed',
        genres: ['ดราม่า', 'แอ็คชั่น', 'โรงเรียน'],
        views: '1.8M',
        subscribers: '450K',
        rank: 3,
        rankChange: 0,
    },
    {
        id: '4',
        title: 'มหาเวทย์ผนึกมาร',
        altTitle: 'Jujutsu Kaisen',
        author: 'Gege Akutami',
        description: 'อิตาโดริ ยูจิ นักเรียนมัธยมปลายที่มีสมรรถภาพทางกายเหนือคนปกติ ได้เข้าไปพัวพันกับโลกของไสยเวทหลังจากกลืนนิ้วของสุคุนะ ราชาแห่งคำสาปเข้าไป',
        cover: '/placeholder-4.jpg',
        rating: 9.4,
        chapters: 250,
        status: 'ongoing',
        isHot: true,
        genres: ['แฟนตาซี', 'แอ็คชั่น', 'สยองขวัญ'],
        views: '2.1M',
        subscribers: '650K',
        rank: 4,
        rankChange: 5,
    },
    {
        id: '5',
        title: 'ฮีโร่ อคาเดเมีย',
        altTitle: 'My Hero Academia',
        author: 'Kohei Horikoshi',
        description: 'ในโลกที่ผู้คนส่วนใหญ่มีพลังพิเศษที่เรียกว่า "อัตลักษณ์" มิโดริยะ อิซุคุ เด็กหนุ่มที่ไร้พลังกลับใฝ่ฝันอยากจะเป็นฮีโร่ จนกระทั่งได้พบกับออลไมท์ ฮีโร่อันดับหนึ่ง',
        cover: '/placeholder-5.jpg',
        rating: 9.0,
        chapters: 400,
        status: 'ongoing',
        genres: ['แอ็คชั่น', 'แฟนตาซี', 'โรงเรียน'],
        views: '1.5M',
        subscribers: '380K',
        rank: 5,
        rankChange: 1,
    },
    {
        id: '6',
        title: 'โซโล เลเวลลิ่ง',
        altTitle: 'Solo Leveling',
        author: 'Chugong',
        description: 'ในโลกที่มี "เกต" เชื่อมโยงกับมิติของมอนสเตอร์ ซองจินอู ฮันเตอร์แรงค์ E ผู้แสนอ่อนแอได้รับโอกาสครั้งที่สองในดันเจี้ยนลึกลับ ซึ่งเปลี่ยนให้เขาสามารถเพิ่มระดับพลังได้อย่างไร้ขีดจำกัด',
        cover: '/placeholder-7.jpg',
        rating: 9.3,
        chapters: 200,
        status: 'ongoing',
        isNew: true,
        genres: ['แฟนตาซี', 'แอ็คชั่น', 'ผจญภัย'],
        views: '3.5M',
        subscribers: '980K',
        rank: 6,
        rankChange: 2,
    },
    {
        id: '7',
        title: 'บลูล็อค',
        altTitle: 'Blue Lock',
        author: 'Muneyuki Kaneshiro',
        description: 'เพื่อเตรียมพร้อมสำหรับฟุตบอลโลก สมาคมฟุตบอลญี่ปุ่นได้รวบรวมศูนย์หน้าดาวรุ่ง 300 คนมาไว้ใน "บลูล็อค" คุกฟุตบอลที่จะเฟ้นหาสุดยอดกองหน้าที่เห็นแก่ตัวที่สุดเพียงคนเดียว',
        cover: '/placeholder-12.jpg',
        rating: 8.6,
        chapters: 240,
        status: 'ongoing',
        genres: ['กีฬา', 'แอ็คชั่น'],
        views: '1.2M',
        subscribers: '250K',
        rank: 12,
        rankChange: -1,
    },
    {
        id: '8',
        title: 'เชนซอว์แมน',
        altTitle: 'Chainsaw Man',
        author: 'Tatsuki Fujimoto',
        description: 'เด็นจิ ชายหนุ่มผู้อาศัยอยู่กับโปจิตะ ปีศาจเลื่อยยนต์ ต้องกลายเป็นมนุษย์ปีศาจหลังจากถูกหักหลังและฆ่าตาย เพื่อมีชีวิตรอดเขาจึงตกลงทำงานเป็นนักล่าปีศาจให้กับทางการ',
        cover: '/placeholder-11.jpg',
        rating: 8.9,
        chapters: 150,
        status: 'ongoing',
        genres: ['สยองขวัญ', 'แอ็คชั่น', 'ตลก'],
        views: '1.7M',
        subscribers: '420K',
        rank: 11,
        rankChange: 3,
    }
];

export const genres = [
    { name: 'แอ็คชั่น', icon: '⚔️', color: 'bg-red-500' },
    { name: 'โรแมนติก', icon: '💕', color: 'bg-pink-500' },
    { name: 'แฟนตาซี', icon: '🔮', color: 'bg-purple-500' },
    { name: 'ตลก', icon: '😄', color: 'bg-yellow-500' },
    { name: 'ดราม่า', icon: '🎭', color: 'bg-blue-500' },
    { name: 'สยองขวัญ', icon: '👻', color: 'bg-gray-800' },
    { name: 'ผจญภัย', icon: '🗺️', color: 'bg-green-500' },
    { name: 'กีฬา', icon: '⚽', color: 'bg-orange-500' },
    { name: 'ไซไฟ', icon: '🚀', color: 'bg-cyan-500' },
    { name: 'ลึกลับ', icon: '🔍', color: 'bg-indigo-500' },
    { name: 'โรงเรียน', icon: '🎓', color: 'bg-teal-500' },
    { name: 'ต่อสู้', icon: '🥊', color: 'bg-rose-500' },
];
