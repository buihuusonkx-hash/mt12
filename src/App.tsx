/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PenSquare, FileText, Download, Plus, Trash2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- CƠ SỞ DỮ LIỆU CHUẨN CT 2018 (SÁCH CÁNH DIỀU) ---
const curriculumData: Record<string, Record<string, { nhanBiet: string; thongHieu: string; vanDung: string }>> = {
  "Chương VI. Một số yếu tố của xác suất": {
    "Xác suất có điều kiện": {
      nhanBiet: "- Nhận biết được khái niệm xác suất có điều kiện.",
      thongHieu: "- Tính được xác suất có điều kiện trong những trường hợp đơn giản.\n- Nhận biết được hai biến cố độc lập.",
      vanDung: "- Giải quyết được một số bài toán thực tế có sử dụng xác suất có điều kiện."
    },
    "Xác suất toàn phần": {
      nhanBiet: "- Nhận biết được công thức xác suất toàn phần.\n- Nhận biết được công thức Bayes.",
      thongHieu: "- Vận dụng được công thức xác suất toàn phần và công thức Bayes để tính toán xác suất trong các bài toán đơn giản.",
      vanDung: "- Giải quyết được một số bài toán thực tiễn gắn với công thức xác suất toàn phần và công thức Bayes."
    }
  },
  "Chương 1. Nguyên hàm, tích phân": {
    "Nguyên hàm": {
      nhanBiet: "- Nhận biết được khái niệm nguyên hàm của một hàm số.\n- Nhận biết được bảng nguyên hàm cơ bản.",
      thongHieu: "- Tính được nguyên hàm trong những trường hợp đơn giản.",
      vanDung: "- Giải quyết bài toán thực tiễn gắn với nguyên hàm."
    },
    "Tích phân": {
      nhanBiet: "- Nhận biết được khái niệm và tính chất của tích phân.",
      thongHieu: "- Tính được tích phân bằng bảng nguyên hàm và tính chất.",
      vanDung: "- Sử dụng phương pháp đổi biến, từng phần.\n- Ứng dụng tích phân giải quyết bài toán thực tế."
    }
  }
};

const defaultLevels = () => [
  { tenMucDo: 'Nhận biết', yeuCau: '', color: 'text-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Thông hiểu', yeuCau: '', color: 'text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-100', qs: { nlc: '', ds: '', tln: '' } },
  { tenMucDo: 'Vận dụng', yeuCau: '', color: 'text-rose-600', bgColor: 'bg-rose-50', borderColor: 'border-rose-100', qs: { nlc: '', ds: '', tln: '' } }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('nhap-lieu');
  const [data, setData] = useState<any[]>([]);

  // Khởi tạo 1 chương trống khi load app
  useEffect(() => {
    setData([{ tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: 0, mucDos: defaultLevels() }] }]);
  }, []);

  const themChuongMoi = () => {
    setData([...data, { tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: 0, mucDos: defaultLevels() }] }]);
  };

  const xoaChuong = (cIdx: number) => {
    const newData = data.filter((_, index) => index !== cIdx);
    setData(newData.length ? newData : [{ tenChuong: '', noiDungs: [{ tenNoiDung: '', soTiet: 0, mucDos: defaultLevels() }] }]);
  };

  const themNoiDung = (chuongIndex: number) => {
    const newData = [...data];
    newData[chuongIndex].noiDungs.push({ tenNoiDung: '', soTiet: 0, mucDos: defaultLevels() });
    setData(newData);
  };

  const xoaNoiDung = (chuongIndex: number, ndIndex: number) => {
    const newData = [...data];
    newData[chuongIndex].noiDungs = newData[chuongIndex].noiDungs.filter((_: any, index: number) => index !== ndIndex);
    if (newData[chuongIndex].noiDungs.length === 0) {
      newData[chuongIndex].noiDungs = [{ tenNoiDung: '', soTiet: 0, mucDos: defaultLevels() }];
    }
    setData(newData);
  };

  // HÀM XỬ LÝ LÕI: Tự động map Yêu cầu cần đạt
  const handleChonNoiDung = (chuongIndex: number, ndIndex: number, tenNoiDungSelected: string) => {
    const newData = JSON.parse(JSON.stringify(data));
    const chuong = newData[chuongIndex];
    const noiDung = chuong.noiDungs[ndIndex];
    
    noiDung.tenNoiDung = tenNoiDungSelected;

    const chuongData = curriculumData[chuong.tenChuong];
    if (chuongData && chuongData[tenNoiDungSelected]) {
      const yc = chuongData[tenNoiDungSelected];
      noiDung.mucDos[0].yeuCau = yc.nhanBiet;
      noiDung.mucDos[1].yeuCau = yc.thongHieu;
      noiDung.mucDos[2].yeuCau = yc.vanDung;
    } else {
      noiDung.mucDos.forEach((md: any) => md.yeuCau = '');
    }
    
    setData(newData);
  };

  // Cập nhật số câu hỏi
  const handleUpdateQS = (cIdx: number, nIdx: number, mIdx: number, field: string, value: string) => {
    const newData = JSON.parse(JSON.stringify(data));
    newData[cIdx].noiDungs[nIdx].mucDos[mIdx].qs[field] = value;
    setData(newData);
  };

  // Cập nhật số tiết
  const handleUpdateSoTiet = (cIdx: number, nIdx: number, value: number) => {
    const newData = JSON.parse(JSON.stringify(data));
    newData[cIdx].noiDungs[nIdx].soTiet = value;
    setData(newData);
  };

  // Hàm đếm số câu từ chuỗi (ví dụ: "Câu 1, 2" -> 2 câu)
  const countQuestions = (input: string) => {
    if (!input || !input.trim()) return 0;
    // Tách theo dấu phẩy, chấm phẩy hoặc từ "và", loại bỏ các phần tử rỗng
    return input.split(/[,;\s]+(v\u00E0)?\s*/).filter(s => s && s.match(/\d/)).length;
  };

  // Tính tổng số câu và điểm
  const getTotals = () => {
    let p1 = 0, p2 = 0, p3 = 0;
    data.forEach(c => {
      c.noiDungs.forEach((nd: any) => {
        nd.mucDos.forEach((md: any) => {
          p1 += countQuestions(md.qs.nlc);
          p2 += countQuestions(md.qs.ds);
          p3 += countQuestions(md.qs.tln);
        });
      });
    });
    return { 
      p1, p2, p3, 
      total: p1 + p2 + p3,
      score1: p1 * 0.25,
      score2: p2 * 1.0,
      score3: p3 * 0.5,
      totalScore: (p1 * 0.25) + (p2 * 1.0) + (p3 * 0.5)
    };
  };

  const totals = getTotals();

  // THUẬT TOÁN TỰ ĐỘNG PHÂN BỔ (CHUẨN 2025)
  const tuDongPhanBo = () => {
    const newData = JSON.parse(JSON.stringify(data));
    const totalSotiet = newData.reduce((acc: number, c: any) => acc + c.noiDungs.reduce((sum: number, nd: any) => sum + (nd.soTiet || 0), 0), 0);
    
    if (totalSotiet === 0) {
      alert("Vui lòng nhập 'Số tiết' cho các nội dung kiến thức trước khi tự động phân bổ!");
      return;
    }

    // Định mức số câu theo cấu trúc 2025: 12 MC, 4 T/F, 6 SA
    const quota = { p1: 12, p2: 4, p3: 6 };
    let currentIdx = { p1: 1, p2: 1, p3: 1 };

    // Danh sách phẳng các bài để dễ tính toán
    const allNoiDungs: any[] = [];
    newData.forEach((c: any, cIdx: number) => {
      c.noiDungs.forEach((nd: any, nIdx: number) => {
        allNoiDungs.push({ cIdx, nIdx, soTiet: nd.soTiet || 0 });
      });
    });

    // Phân bổ câu hỏi theo tỷ lệ số tiết
    allNoiDungs.forEach((item, idx) => {
      const { cIdx, nIdx, soTiet } = item;
      const ratio = soTiet / totalSotiet;
      
      // Tính số câu cho từng phần (làm tròn)
      const c1 = Math.round(quota.p1 * ratio);
      const c2 = Math.round(quota.p2 * ratio);
      const c3 = Math.round(quota.p3 * ratio);

      // Reset các trường
      newData[cIdx].noiDungs[nIdx].mucDos.forEach((md: any) => {
        md.qs.nlc = '';
        md.qs.ds = '';
        md.qs.tln = '';
      });

      // Phân bổ câu vào các mức độ (Ví dụ quy tắc: NB > TH > VD)
      // Phần I (MC)
      for (let i = 0; i < c1; i++) {
        const level = i < Math.ceil(c1 * 0.5) ? 0 : (i < Math.ceil(c1 * 0.8) ? 1 : 2);
        const current = newData[cIdx].noiDungs[nIdx].mucDos[level].qs.nlc;
        newData[cIdx].noiDungs[nIdx].mucDos[level].qs.nlc = (current ? current + ', ' : '') + `Câu ${currentIdx.p1++}`;
      }

      // Phần II (True/False)
      for (let i = 0; i < c2; i++) {
        const level = i < Math.ceil(c2 * 0.5) ? 0 : (i < Math.ceil(c2 * 0.8) ? 1 : 2);
        const current = newData[cIdx].noiDungs[nIdx].mucDos[level].qs.ds;
        newData[cIdx].noiDungs[nIdx].mucDos[level].qs.ds = (current ? current + ', ' : '') + `Câu ${currentIdx.p2++}`;
      }

      // Phần III (Short Answer)
      for (let i = 0; i < c3; i++) {
        const level = i < Math.ceil(c3 * 0.5) ? 0 : (i < Math.ceil(c3 * 0.8) ? 1 : 2);
        const current = newData[cIdx].noiDungs[nIdx].mucDos[level].qs.tln;
        newData[cIdx].noiDungs[nIdx].mucDos[level].qs.tln = (current ? current + ', ' : '') + `Câu ${currentIdx.p3++}`;
      }
    });

    // Điều chỉnh khớp tổng số câu nếu bị dư/thiếu do làm tròn
    // (Trong phiên bản này ta để người dùng chỉnh sửa thêm nếu cần)
    
    setData(newData);
  };

  const calculateRowSpan = (chuong: any) => {
    return chuong.noiDungs.reduce((total: number, nd: any) => total + nd.mucDos.length, 0);
  };

  let globalRowIdx = 0; // Để tính STT liên tục cho bài học


  return (
    <div className="min-h-screen py-12 px-4 bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-indigo-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-3">Smarter Education Tools</p>
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight italic">Math Matrix <span className="text-indigo-600">Pro</span></h1>
          <div className="h-1 w-20 bg-indigo-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
            Hệ thống chuyên dụng tối ưu hóa quy trình xây dựng ma trận và đặc tả đề thi theo chuẩn chương trình GDPT 2018.
          </p>
        </motion.div>
      </header>

      {/* Tabs */}
      <div className="flex justify-center space-x-2 mb-10 overflow-x-auto py-2">
        <button 
          onClick={() => setActiveTab('nhap-lieu')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 whitespace-nowrap ${activeTab === 'nhap-lieu' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <PenSquare className="w-4 h-4 mr-2" /> Nhập liệu & Cấu trúc
        </button>
        <button 
          onClick={() => setActiveTab('ma-tran')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 whitespace-nowrap ${activeTab === 'ma-tran' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <Plus className="w-4 h-4 mr-2" /> Ma trận Đề thi
        </button>
        <button 
          onClick={() => setActiveTab('dac-ta')} 
          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center transition-all duration-300 whitespace-nowrap ${activeTab === 'dac-ta' ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 scale-105' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
        >
          <FileText className="w-4 h-4 mr-2" /> Bảng Đặc tả Đề
        </button>
      </div>

      <main className="max-w-[1400px] mx-auto">
        <AnimatePresence mode="wait">
          {/* TAB 1: NHẬP LIỆU */}
          {activeTab === 'nhap-lieu' && (
            <motion.div 
              key="nhap-lieu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Cấu trúc Ma trận</h2>
                  <p className="text-slate-500 text-sm">Thiết lập các chương, nội dung và phân bổ câu hỏi.</p>
                </div>
                <button 
                  onClick={themChuongMoi} 
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" /> Thêm Chương Mới
                </button>
              </div>
              
              {data.map((chuong, cIdx) => (
                <motion.div 
                  layout
                  key={`c-${cIdx}`} 
                  className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div className="flex-1 w-full">
                      <label className="block text-[10px] font-black text-indigo-600 mb-2 uppercase tracking-widest">Chương / Chủ đề {cIdx + 1}</label>
                      <div className="flex gap-3 relative">
                        <input 
                          list={`chuong-suggestions-${cIdx}`}
                          className="flex-1 p-4 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 outline-none bg-slate-50 font-bold text-slate-800 transition-all pr-12"
                          value={chuong.tenChuong}
                          placeholder="Chọn hoặc nhập tên Chương / Chủ đề..."
                          onChange={(e) => {
                            const newData = JSON.parse(JSON.stringify(data));
                            newData[cIdx].tenChuong = e.target.value;
                            setData(newData);
                          }}
                        />
                        <ChevronRight className="absolute right-16 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 rotate-90 pointer-events-none" />
                        <datalist id={`chuong-suggestions-${cIdx}`}>
                          {Object.keys(curriculumData).map(c => <option key={c} value={c}>{c}</option>)}
                        </datalist>
                        <button 
                          onClick={() => xoaChuong(cIdx)}
                          className="p-4 text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors border-2 border-transparent hover:border-rose-100"
                          title="Xóa chương"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {chuong.tenChuong && chuong.noiDungs.map((nd: any, nIdx: number) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={`n-${nIdx}`} 
                        className="ml-0 md:ml-10 mt-6 p-6 bg-slate-50/50 rounded-3xl border border-slate-100 relative"
                      >
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                          <div className="flex-[3] w-full">
                            <div className="flex justify-between items-center mb-3">
                              <label className="block text-[10px] font-black text-indigo-400 uppercase tracking-widest">Nội dung kiến thức {nIdx + 1}</label>
                              <button 
                                onClick={() => xoaNoiDung(cIdx, nIdx)}
                                className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                            <div className="relative group">
                              <input 
                                list={`nd-suggestions-${cIdx}-${nIdx}`}
                                className="w-full p-4 border-2 border-slate-50 rounded-2xl focus:border-indigo-500 outline-none bg-white shadow-xl shadow-slate-100/50 font-bold text-slate-800 transition-all pr-12"
                                value={nd.tenNoiDung}
                                placeholder="Nhập hoặc chọn nội dung kiến thức..."
                                onChange={(e) => {
                                  const newData = JSON.parse(JSON.stringify(data));
                                  newData[cIdx].noiDungs[nIdx].tenNoiDung = e.target.value;
                                  setData(newData);
                                }}
                                onBlur={(e) => {
                                  // Nếu nội dung khớp với gợi ý thì tự động map yêu cầu
                                  handleChonNoiDung(cIdx, nIdx, e.target.value);
                                }}
                              />
                              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 rotate-90" />
                              <datalist id={`nd-suggestions-${cIdx}-${nIdx}`}>
                                {Object.keys(curriculumData[chuong.tenChuong] || {}).map(n => <option key={n} value={n}>{n}</option>)}
                              </datalist>
                            </div>
                          </div>
                          <div className="flex-1 w-full">
                            <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest text-center">SỐ TIẾT</label>
                            <div className="p-1 bg-white rounded-3xl border-2 border-slate-50 shadow-xl shadow-slate-100/50">
                              <input 
                                type="number"
                                className="w-full p-4 border-none rounded-2xl outline-none bg-transparent font-black text-slate-800 text-center text-xl"
                                value={nd.soTiet || ''}
                                placeholder="0"
                                onChange={(e) => handleUpdateSoTiet(cIdx, nIdx, parseInt(e.target.value) || 0)}
                              />
                            </div>
                          </div>
                        </div>

                        {nd.tenNoiDung && (
                          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {nd.mucDos.map((md: any, mIdx: number) => (
                              <div key={`m-${mIdx}`} className={`p-5 rounded-2xl border-2 ${md.borderColor} ${md.bgColor} transition-all hover:shadow-md`}>
                                <div className="flex items-center mb-4">
                                  <div className={`w-2 h-2 rounded-full mr-2 ${md.color.replace('text', 'bg')}`}></div>
                                  <p className={`font-black text-xs uppercase tracking-wider ${md.color}`}>{md.tenMucDo}</p>
                                </div>
                                <div className="space-y-4">
                                  <div>
                                    <label className="block text-[9px] font-bold text-slate-400 uppercase mb-2 ml-1">Yêu cầu cần đạt (Sửa nội dung)</label>
                                    <textarea 
                                      className="w-full p-3 bg-white/50 border border-slate-200 rounded-xl text-[10px] focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none leading-relaxed text-slate-600 h-24"
                                      value={md.yeuCau}
                                      onChange={(e) => {
                                        const newData = JSON.parse(JSON.stringify(data));
                                        newData[cIdx].noiDungs[nIdx].mucDos[mIdx].yeuCau = e.target.value;
                                        setData(newData);
                                      }}
                                    />
                                  </div>
                                  <div className="grid grid-cols-1 gap-3">
                                    <div className="group">
                                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Nhiều lựa chọn</label>
                                      <input 
                                        placeholder="Câu 1, 2..." 
                                        className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={md.qs.nlc} 
                                        onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'nlc', e.target.value)}
                                      />
                                    </div>
                                    <div className="group">
                                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Đúng - Sai</label>
                                      <input 
                                        placeholder="Câu 1a, 1b..." 
                                        className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={md.qs.ds} 
                                        onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'ds', e.target.value)}
                                      />
                                    </div>
                                    <div className="group">
                                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Trả lời ngắn</label>
                                      <input 
                                        placeholder="Câu 1..." 
                                        className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={md.qs.tln} 
                                        onChange={e => handleUpdateQS(cIdx, nIdx, mIdx, 'tln', e.target.value)}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {chuong.tenChuong && (
                    <button 
                      onClick={() => themNoiDung(cIdx)} 
                      className="mt-8 ml-0 md:ml-10 px-6 py-3 border-2 border-dashed border-slate-200 text-slate-500 font-bold text-xs rounded-2xl hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all flex items-center group"
                    >
                      <Plus className="w-3 h-3 mr-2 group-hover:rotate-90 transition-transform" /> Thêm nội dung kiến thức khác
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* TAB 2: MA TRẬN ĐỀ THI */}
          {activeTab === 'ma-tran' && (
            <motion.div 
              key="ma-tran"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl relative"
            >
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Ma trận Đề kiểm tra Môn Toán 12</h2>
                <p className="text-slate-400 text-xs mt-2 italic font-medium">(Dành cho kỳ thi tốt nghiệp THPT và kiểm tra định kỳ)</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button onClick={themChuongMoi} className="px-5 py-2.5 bg-slate-600 text-white rounded-lg font-bold text-xs flex items-center hover:bg-slate-700 transition-all shadow-md">
                    <Plus className="w-3.5 h-3.5 mr-2" /> Thêm Chương
                  </button>
                  <button onClick={() => {
                    if (data.length === 0) themChuongMoi();
                    else themNoiDung(data.length - 1);
                  }} className="px-5 py-2.5 bg-indigo-500 text-white rounded-lg font-bold text-xs flex items-center hover:bg-indigo-600 transition-all shadow-md">
                    <Plus className="w-3.5 h-3.5 mr-2" /> Thêm Bài Mới
                  </button>
                  <button onClick={tuDongPhanBo} className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg font-bold text-xs flex items-center hover:bg-emerald-600 transition-all shadow-md">
                    <FileText className="w-3.5 h-3.5 mr-2" /> Tự Động Phân Bổ
                  </button>
                  <button className="px-5 py-2.5 bg-sky-600 text-white rounded-lg font-bold text-xs flex items-center hover:bg-sky-700 transition-all shadow-md">
                    <Download className="w-3.5 h-3.5 mr-2" /> Xuất File Word
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full border-collapse text-[11px] min-w-[1200px]">
                  <thead>
                    <tr className="bg-[#f8fbff] text-slate-800">
                      <th className="border border-slate-200 p-3 w-12 text-center" rowSpan={3}>STT</th>
                      <th className="border border-slate-200 p-3 w-16 text-center" rowSpan={3}>SỐ TIẾT</th>
                      <th className="border border-slate-200 p-3 text-center uppercase font-black" rowSpan={3}>Nội dung kiến thức, đơn vị kiến thức</th>
                      <th className="border border-slate-200 p-2 text-center font-black bg-indigo-50/50" colSpan={9}>SỐ CÂU HỎI THEO MỨC ĐỘ NHẬN THỨC</th>
                      <th className="border border-slate-200 p-3 w-20 text-center font-black" rowSpan={3}>TỔNG SỐ CÂU</th>
                      <th className="border border-slate-200 p-3 w-20 text-center font-black" rowSpan={3}>TỶ LỆ (%)</th>
                    </tr>
                    <tr className="bg-white">
                      <th className="border border-slate-200 p-1.5 text-center font-bold bg-emerald-50/30" colSpan={3}>TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN</th>
                      <th className="border border-slate-200 p-1.5 text-center font-bold bg-amber-50/30" colSpan={3}>TRẮC NGHIỆM ĐÚNG/SAI</th>
                      <th className="border border-slate-200 p-1.5 text-center font-bold bg-rose-50/30" colSpan={3}>TRẢ LỜI NGẮN</th>
                    </tr>
                    <tr className="bg-slate-50/50 text-slate-500 font-bold">
                      <th className="border border-slate-200 p-1.5">NB</th>
                      <th className="border border-slate-200 p-1.5">TH</th>
                      <th className="border border-slate-200 p-1.5">VD</th>
                      <th className="border border-slate-200 p-1.5">NB</th>
                      <th className="border border-slate-200 p-1.5">TH</th>
                      <th className="border border-slate-200 p-1.5">VD</th>
                      <th className="border border-slate-200 p-1.5">NB</th>
                      <th className="border border-slate-200 p-1.5">TH</th>
                      <th className="border border-slate-200 p-1.5">VD, VDC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(() => {
                      let globalCounter = 0;
                      return data.flatMap((chuong, cIdx) => 
                        chuong.noiDungs.map((nd: any, nIdx: number) => {
                          globalCounter++;
                          const q1 = [countQuestions(nd.mucDos[0].qs.nlc), countQuestions(nd.mucDos[1].qs.nlc), countQuestions(nd.mucDos[2].qs.nlc)];
                          const q2 = [countQuestions(nd.mucDos[0].qs.ds), countQuestions(nd.mucDos[1].qs.ds), countQuestions(nd.mucDos[2].qs.ds)];
                          const q3 = [countQuestions(nd.mucDos[0].qs.tln), countQuestions(nd.mucDos[1].qs.tln), countQuestions(nd.mucDos[2].qs.tln)];
                          const rowTotal = q1.reduce((a, b) => a + b, 0) + q2.reduce((a, b) => a + b, 0) + q3.reduce((a, b) => a + b, 0);
                          
                          return (
                            <tr key={`mt-${cIdx}-${nIdx}`} className="hover:bg-slate-100 transition-colors">
                              <td className="border border-slate-100 p-3 text-center text-slate-400 font-medium">{globalCounter}</td>
                              <td className="border border-slate-100 p-3 text-center font-bold bg-slate-50/30">{nd.soTiet || 0}</td>
                              <td className="border border-slate-100 p-3 font-bold text-slate-700">
                                {nd.tenNoiDung || <span className="text-slate-200 italic font-normal">Chưa nhập nội dung...</span>}
                              </td>
                              {/* Part I */}
                              <td className="border border-slate-100 p-3 text-center bg-emerald-50/10 font-bold">{q1[0] || 0}</td>
                              <td className="border border-slate-100 p-3 text-center bg-emerald-50/10 font-bold">{q1[1] || 0}</td>
                              <td className="border border-slate-100 p-3 text-center bg-emerald-50/10 font-bold">{q1[2] || 0}</td>
                              {/* Part II */}
                              <td className="border border-slate-100 p-3 text-center bg-amber-50/10 font-bold">{q2[0] || 0}</td>
                              <td className="border border-slate-100 p-3 text-center bg-amber-50/10 font-bold">{q2[1] || 0}</td>
                              <td className="border border-slate-100 p-3 text-center bg-amber-50/10 font-bold">{q2[2] || 0}</td>
                              {/* Part III */}
                              <td className="border border-slate-100 p-3 text-center bg-rose-50/10 font-bold">{q3[0] || 0}</td>
                              <td className="border border-slate-100 p-3 text-center bg-rose-50/10 font-bold">{q3[1] || 0}</td>
                              <td className="border border-slate-100 p-3 text-center bg-rose-50/10 font-bold">{q3[2] || 0}</td>
                              
                              <td className="border border-slate-100 p-3 text-center font-black text-indigo-600 bg-indigo-50/20">{rowTotal}</td>
                              <td className="border border-slate-100 p-3 text-center font-bold text-slate-400">{totals.total > 0 ? ((rowTotal/totals.total)*100).toFixed(0) : 0}%</td>
                            </tr>
                          );
                        })
                      );
                    })()}

                    {/* Tổng cộng row */}
                    <tr className="bg-slate-900 text-white font-black">
                      <td className="border border-slate-800 p-4 text-center" colSpan={3}>TỔNG CỘNG</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[0].qs.nlc), 0), 0)}</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[1].qs.nlc), 0), 0)}</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[2].qs.nlc), 0), 0)}</td>
                      
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[0].qs.ds), 0), 0)}</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[1].qs.ds), 0), 0)}</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[2].qs.ds), 0), 0)}</td>
                      
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[0].qs.tln), 0), 0)}</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[1].qs.tln), 0), 0)}</td>
                      <td className="border border-slate-800 p-4 text-center">{data.reduce((acc, c) => acc + c.noiDungs.reduce((a: any, nd: any) => a + countQuestions(nd.mucDos[2].qs.tln), 0), 0)}</td>
                      
                      <td className="border border-slate-800 p-4 text-center bg-indigo-600">{totals.total}</td>
                      <td className="border border-slate-800 p-4 text-center">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Bottom Cards Summary */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 flex items-center space-x-6">
                  <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"></div>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">PHẦN I: TRẮC NGHIỆM</h3>
                    <p className="text-2xl font-black text-slate-900">{totals.p1} / 12 <span className="text-[10px] text-slate-400 font-medium">câu</span></p>
                    <p className="text-sm font-bold text-slate-500">Điểm: <span className="text-emerald-600">{totals.score1.toFixed(2)} / 3.00</span></p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 flex items-center space-x-6">
                  <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center">
                    <div className="w-3 h-3 bg-amber-500 rounded-full animate-bounce"></div>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">PHẦN II: ĐÚNG/SAI</h3>
                    <p className="text-2xl font-black text-slate-900">{totals.p2} / 4 <span className="text-[10px] text-slate-400 font-medium">câu</span></p>
                    <p className="text-sm font-bold text-slate-500">Điểm: <span className="text-amber-600">{totals.score2.toFixed(2)} / 4.00</span></p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 flex items-center space-x-6">
                  <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center">
                    <div className="w-3 h-3 bg-rose-500 rounded-full animate-bounce"></div>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-1">PHẦN III: TRẢ LỜI NGẮN</h3>
                    <p className="text-2xl font-black text-slate-900">{totals.p3} / 6 <span className="text-[10px] text-slate-400 font-medium">câu</span></p>
                    <p className="text-sm font-bold text-slate-500">Điểm: <span className="text-rose-600">{totals.score3.toFixed(2)} / 3.00</span></p>
                  </div>
                </div>
              </div>

              <div className="mt-12 text-center text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
                App được thiết kế bởi <span className="text-slate-900">Bùi Thị Kiên</span>
              </div>
            </motion.div>
          )}

          {/* TAB 3: BẢNG ĐẶC TẢ */}
          {activeTab === 'dac-ta' && (
            <motion.div 
              key="dac-ta"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Bảng Đặc tả Đề thi</h2>
                  <p className="text-slate-500 text-sm mt-1">Chi tiết yêu cầu cần đạt và cấu trúc phân bổ câu hỏi.</p>
                </div>
                <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center shadow-lg shadow-slate-200">
                  <Download className="w-4 h-4 mr-2" /> Xuất bản (PDF/Excel)
                </button>
              </div>

              <div className="overflow-x-auto -mx-8 px-8">
                <table className="w-full border-collapse text-sm min-w-[1000px]">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="border border-slate-800 p-4 w-12 text-[10px] uppercase font-black" rowSpan={3}>TT</th>
                      <th className="border border-slate-800 p-4 w-56 text-[10px] uppercase font-black" rowSpan={3}>Chương / Chủ đề</th>
                      <th className="border border-slate-800 p-4 w-48 text-[10px] uppercase font-black" rowSpan={3}>Nội dung</th>
                      <th className="border border-slate-800 p-4 w-32 text-[10px] uppercase font-black" rowSpan={3}>Mức độ</th>
                      <th className="border border-slate-800 p-4 text-[10px] uppercase font-black" rowSpan={3}>Yêu cầu cần đạt</th>
                      <th className="border border-slate-800 p-2 text-[10px] uppercase font-black" colSpan={9}>Số câu hỏi theo định dạng</th>
                    </tr>
                    <tr className="bg-slate-800 text-slate-300">
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Nhiều lựa chọn</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Đúng - Sai (ý)</th>
                      <th className="border border-slate-700 p-2 text-[9px] uppercase font-bold" colSpan={3}>Trả lời ngắn</th>
                    </tr>
                    <tr className="bg-slate-100 text-slate-500">
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Biết</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">Hiểu</th>
                      <th className="border border-slate-200 p-1.5 w-14 text-[8px] font-black">VD</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    {data.map((chuong, cIdx) => (
                      chuong.tenChuong && chuong.noiDungs.map((nd: any, nIdx: number) => (
                        nd.tenNoiDung && nd.mucDos.map((md: any, mIdx: number) => (
                          <tr key={`row-${cIdx}-${nIdx}-${mIdx}`} className="hover:bg-indigo-50/30 transition-colors group">
                            {nIdx === 0 && mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-black text-center bg-slate-50" rowSpan={calculateRowSpan(chuong)}>{cIdx + 1}</td>
                            )}
                            {nIdx === 0 && mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-black text-slate-900 bg-slate-50" rowSpan={calculateRowSpan(chuong)}>{chuong.tenChuong}</td>
                            )}
                            {mIdx === 0 && (
                              <td className="border border-slate-200 p-4 font-bold text-indigo-600" rowSpan={nd.mucDos.length}>{nd.tenNoiDung}</td>
                            )}
                            <td className={`border border-slate-200 p-4 text-[11px] font-black text-center uppercase tracking-tighter ${md.color}`}>
                              {md.tenMucDo}
                            </td>
                            <td className="border border-slate-200 p-4 whitespace-pre-line text-[11px] leading-relaxed text-justify text-slate-600">
                              {md.yeuCau || '---'}
                            </td>
                            {/* Multiple Choice */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.nlc : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.nlc : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.nlc : ''}</td>
                            {/* Đúng Sai */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.ds : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.ds : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.ds : ''}</td>
                            {/* Trả lời ngắn */}
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 0 ? md.qs.tln : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 1 ? md.qs.tln : ''}</td>
                            <td className="border border-slate-200 p-2 text-center font-bold text-slate-900">{mIdx === 2 ? md.qs.tln : ''}</td>
                          </tr>
                        ))
                      ))
                    ))}
                    {data.every(c => !c.tenChuong) && (
                      <tr>
                        <td colSpan={14} className="text-center p-20">
                          <div className="flex flex-col items-center justify-center text-slate-300">
                            <FileText className="w-16 h-16 mb-4 opacity-20" />
                            <p className="italic font-medium">Chưa có dữ liệu. Vui lòng thiết lập cấu trúc tại tab Nhập liệu.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-4xl mx-auto mt-20 text-center pb-12 border-t border-slate-200 pt-8">
        <p className="text-slate-400 text-[10px] uppercase font-black tracking-[0.3em]">Math Matrix Pro &copy; 2026</p>
        <p className="text-slate-400 text-[10px] mt-2 italic">Dành cho giáo viên tối ưu hóa quy trình kiểm tra đánh giá</p>
      </footer>
    </div>
  );
}
