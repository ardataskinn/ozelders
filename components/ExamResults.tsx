export default function ExamResults() {
  const examResults = [
    {
      exam: 'YKS Sayısal',
      year: '2023',
      result: 'Türkiye 536.',
      note: 'ODTÜ Bilgisayar Müh.',
      style: 'bg-blue-50/90 border-blue-200 text-blue-950',
    },
    {
      exam: 'LGS',
      year: '2019',
      result: '%1,37 Dilim',
      note: 'Fen Lisesi yerleştirme',
      style: 'bg-amber-50/90 border-amber-200 text-amber-950',
    },
    {
      exam: 'MSÜ Sayısal',
      year: '2023',
      result: 'Türkiye 2335.',
      note: 'Hava Harp tüm mülakatlar geçildi',
      style: 'bg-emerald-50/90 border-emerald-200 text-emerald-950',
    },
    {
      exam: 'ODTÜ EPE',
      year: '2024',
      result: '91.5 Puan',
      note: 'İngilizce Yeterlilik',
      style: 'bg-violet-50/90 border-violet-200 text-violet-950',
    },
  ]

  const courseGrades = [
    { course: 'Kalkülüs I', grade: 'AA' },
    { course: 'Kalkülüs II', grade: 'AA' },
    { course: 'Diferansiyel', grade: 'BA' },
    { course: 'Fizik I', grade: 'BA' },
    { course: 'Fizik II', grade: 'BA' },
    { course: 'ENG101', grade: 'AA' },
    { course: 'ENG102', grade: 'BA' },
    { course: 'ENG211', grade: 'AA' },
  ]

  return (
    <section id="results" className="py-16 sm:py-20 px-5 sm:px-8 bg-white scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-11">
          <span className="inline-block rounded-full bg-emerald-100 text-emerald-800 px-4 py-1.5 text-sm font-bold mb-3">
            Akademik Geçmiş
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900">
            Sınav Derecelerim &amp; ODTÜ Notlarım
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-slate-600">
            Bu sınavlardan kendim de yeni geçtiğim için öğrencinin hangi noktada tıkandığını çok iyi
            biliyorum.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {examResults.map((item) => (
            <div
              key={item.exam}
              className={`rounded-[26px] border-2 p-6 ${item.style}`}
            >
              <div className="flex items-center justify-between text-sm font-bold opacity-75 mb-3">
                <span>{item.exam}</span>
                <span>{item.year}</span>
              </div>
              <div className="font-display text-3xl font-semibold">{item.result}</div>
              <p className="mt-2 text-sm font-semibold opacity-75">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[26px] border-2 border-slate-100 bg-slate-50/70 p-6 sm:p-7">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 text-center mb-5">
            ODTÜ Temel Ders Notlarım
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {courseGrades.map((course) => (
              <div
                key={course.course}
                className="rounded-2xl border border-slate-200/80 bg-white px-3 py-3 text-center"
              >
                <div className="text-sm font-bold text-slate-600 truncate">{course.course}</div>
                <span
                  className={`mt-1.5 inline-block rounded-full px-3 py-0.5 text-sm font-extrabold ${
                    course.grade === 'AA'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {course.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
