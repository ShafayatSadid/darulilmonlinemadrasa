// components/home/TeacherCard.jsx
import Link from "next/link";
import Image from "next/image";
import { FaGraduationCap, FaArrowRight, FaBookOpen } from "react-icons/fa";

export default function TeacherCard({ teacher }) {
  const initials = teacher.name?.slice(0, 1).toUpperCase() || "?";

  return (
    <div className="group flex flex-col items-center text-center gap-3 rounded-2xl bg-surface border border-border p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30">

      {/* Image */}
      <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-secondary/20 group-hover:border-primary/50 transition-colors duration-300 bg-secondary/10 flex items-center justify-center relative">
        {teacher.image ? (
          <Image
            src={teacher.image}
            alt={teacher.name}
            width={128}
            height={128}
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-secondary text-3xl font-bold">{initials}</span>
        )}
      </div>

      {/* Name & Designation */}
      <div className="mt-2">
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {teacher.name}
        </h3>
        {teacher.designation && (
          <p className="text-sm font-semibold text-secondary mt-0.5">
            {teacher.designation}
          </p>
        )}
      </div>

      {/* Subject & Experience */}
      <div className="flex flex-col gap-1.5 mt-2 w-full">
        {teacher.subject && (
          <div className="flex items-center justify-center gap-2 text-sm text-text-muted">
            <FaBookOpen className="w-3.5 h-3.5 text-primary/70" />
            <span>{teacher.subject}</span>
          </div>
        )}
        {teacher.experience && (
          <div className="flex items-center justify-center gap-2 text-sm text-text-muted">
            <FaGraduationCap className="w-4 h-4 text-primary/70" />
            <span>{teacher.experience}</span>
          </div>
        )}
      </div>

      {/* Profile button */}
      <Link
        href={`/teachers/${teacher._id}`}
        className="mt-4 w-full inline-flex items-center justify-center gap-2 border border-secondary/50 text-secondary hover:bg-secondary hover:text-white font-semibold text-sm px-4 py-2.5 rounded-full transition-all duration-300"
      >
        প্রোফাইল দেখুন
        <FaArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}