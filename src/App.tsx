import React from 'react';
import { 
  Search, 
  Play, 
  Users, 
  Building2, 
  Trophy, 
  Truck, 
  ChevronDown, 
  FileText, 
  Video, 
  Share2, 
  BarChart3, 
  Settings, 
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

const stats = [
  { icon: Users, value: "4500+", label: "Lượt hiển thị GSC", color: "text-blue-500" },
  { icon: Building2, value: "60+", label: "Bài viết SEO", color: "text-emerald-500" },
  { icon: Trophy, value: "10+", label: "Bài đạt Top 10", color: "text-amber-500" },
  { icon: Video, value: "16k+", label: "Lượt xem Youtube", color: "text-rose-500" },
];

const expertise = [
  { icon: FileText, label: "SEO Content" },
  { icon: Settings, label: "On-page Opt" },
  { icon: Share2, label: "Fanpage Mgmt" },
  { icon: Video, label: "Short Video" },
  { icon: BarChart3, label: "Data Analysis" },
  { icon: ShoppingBag, label: "E-commerce" },
];

const experiences = [
  {
    title: "Website & Fanpage Manager",
    company: "Xưởng may gia công thiết kế",
    period: "09/2025 – Nay",
    description: "Viết bài tin tức, blog về kỹ thuật may. Nghiên cứu từ khóa và tối ưu cấu trúc bài viết.",
    icon: FileText
  },
  {
    title: "Video Content Specialist",
    company: "Công ty Tư vấn Kế toán AZ",
    period: "10/2025 – Nay",
    description: "Sản xuất 20 video/tháng về kế toán & thuế. Đạt hơn 16.000 lượt xem trên YouTube.",
    icon: Video
  },
  {
    title: "Fanpage Manager",
    company: "Nội Thất Gia Linh",
    period: "10/2025 – 12/2025",
    description: "Lên nội dung, thiết kế hình ảnh cơ bản và tương tác với khách hàng.",
    icon: Share2
  },
  {
    title: "SEO Website Collaborator",
    company: "caodangsaigon.edu.vn",
    period: "01/2025 – 06/2025",
    description: "Viết 60+ bài chuẩn SEO, tối ưu 52 bài viết cũ cải thiện thứ hạng tìm kiếm.",
    icon: BarChart3
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
              X
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">
              Thanh Xuan <span className="text-primary font-medium text-sm block -mt-1">Content Marketing</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#expertise" className="hover:text-primary transition-colors">Expertise</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#education" className="hover:text-primary transition-colors">Education</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>

          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary transition-all shadow-lg shadow-slate-200">
            Hire Me
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-[1.1] mb-6">
              Premium Content for a <span className="text-primary italic">Digital Growth</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Chuyên viên Content Marketing với kinh nghiệm tối ưu SEO, quản lý Fanpage và sản xuất video ngắn. 
              Làm việc dựa trên dữ liệu để mang lại hiệu quả thực tế cho doanh nghiệp.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-primary/20">
                View My Projects <Play className="w-4 h-4 fill-current" />
              </button>
              
              <div className="flex items-center gap-3 px-6 py-4 bg-slate-50 rounded-full border border-slate-100">
                <Search className="w-5 h-5 text-slate-400" />
                <span className="text-sm text-slate-500">Search my skills...</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-100 pt-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className={`flex items-center justify-center md:justify-start gap-2 mb-1 ${stat.color}`}>
                    <stat.icon className="w-4 h-4" />
                    <span className="font-bold text-2xl text-slate-900">{stat.value}</span>
                  </div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl -z-10"></div>
            
            <div className="relative rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl aspect-[4/5]">
              <img 
                src="https://picsum.photos/seed/marketing-pro/800/1000" 
                alt="Thanh Xuan" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-slate-700">Available for new projects</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar (Aesthetic touch from image) */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-primary p-4 rounded-2xl shadow-2xl flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3 flex-1">
            {['SEO Strategy', 'Video Production', 'Social Media', 'E-commerce'].map((filter) => (
              <button key={filter} className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors">
                {filter} <ChevronDown className="w-4 h-4" />
              </button>
            ))}
          </div>
          <button className="bg-white text-primary px-8 py-2 rounded-lg font-bold hover:bg-slate-50 transition-colors flex items-center gap-2">
            <Search className="w-4 h-4" /> Search
          </button>
        </div>
      </div>

      {/* Expertise Section */}
      <section id="expertise" className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core Expertise</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Browse through my specialized skills tailored for modern digital marketing solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {expertise.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 bg-white border border-slate-100 rounded-3xl text-center hover:shadow-xl hover:border-primary/20 transition-all group"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <span className="font-bold text-slate-700 text-sm">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                World-Class Marketing Services for your <span className="text-primary italic">Brand Growth</span>
              </h2>
              <p className="text-slate-600 mb-10 text-lg">
                Kinh nghiệm thực chiến đa dạng từ quản lý nội dung website, fanpage đến sản xuất video viral. 
                Luôn chú trọng vào kết quả hiển thị và tương tác thực tế.
              </p>
              <button className="flex items-center gap-2 font-bold text-primary group">
                More Experience <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

            <div className="grid gap-6">
              {experiences.map((exp, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 flex gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex-shrink-0 flex items-center justify-center">
                    <exp.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">{exp.title}</h3>
                    <p className="text-sm text-primary font-semibold mb-2">{exp.company} • {exp.period}</p>
                    <p className="text-sm text-slate-500 leading-relaxed">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section-padding">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Education</span>
              <h2 className="text-4xl font-bold mb-6">Academic Excellence</h2>
              <div className="space-y-8">
                <div className="border-l-2 border-primary/30 pl-6">
                  <h3 className="text-2xl font-bold mb-2">Trường Cao đẳng Sài Gòn</h3>
                  <p className="text-slate-400 mb-4">2023 – 2025 • Ngành Thương mại điện tử</p>
                  <div className="flex flex-wrap gap-4">
                    <span className="px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium">Tốt nghiệp loại Xuất sắc</span>
                    <span className="px-4 py-1.5 bg-primary/20 text-primary rounded-full text-sm font-bold">GPA: 3.8 / 4.0</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col justify-center text-center">
                <span className="text-4xl font-bold text-primary mb-2">3.8</span>
                <span className="text-sm text-slate-400 font-medium">GPA Score</span>
              </div>
              <div className="aspect-square rounded-3xl bg-primary p-8 flex flex-col justify-center text-center">
                <Trophy className="w-10 h-10 text-white mx-auto mb-4" />
                <span className="text-sm text-white font-bold uppercase tracking-wider">Excellent Graduate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Let's Build Something Great Together</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold text-slate-900 mb-1">Call Me</h4>
              <p className="text-slate-500">0971 560 029</p>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold text-slate-900 mb-1">Email Me</h4>
              <p className="text-slate-500 text-sm break-all">dangtranthannhxuan1310@gmail.com</p>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold text-slate-900 mb-1">Location</h4>
              <p className="text-slate-500">TP Hồ Chí Minh</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">X</div>
            <span className="font-bold text-slate-800">Thanh Xuan</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 Đặng Trần Thanh Xuân. All rights reserved.</p>
          <div className="flex gap-6">
            {['Facebook', 'LinkedIn', 'YouTube'].map(social => (
              <a key={social} href="#" className="text-slate-400 hover:text-primary text-sm font-medium transition-colors">{social}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
