import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

interface TeamMember {
  id: number;
  role: string;
  image: string;
  bio: string;
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

const TeamGrid = () => {
  const teamMembers: TeamMember[] = [
    {
      id: 1,
      role: "Founder & Lead Developer",
      image: "👨‍💻",
      bio: "Full-stack expert with 8+ years building scalable web solutions",
      socials: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      id: 2,
      role: "UI/UX Design Lead",
      image: "👩‍🎨",
      bio: "Creative designer obsessed with user experience and pixels",
      socials: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      id: 3,
      role: "Backend Architecture",
      image: "👨‍🔧",
      bio: "Database wizard and API architect specializing in performance",
      socials: {
        github: "#",
        linkedin: "#",
        email: "#"
      }
    },
    {
      id: 4,
      role: "Project Manager",
      image: "👩‍💼",
      bio: "Ensures every project exceeds expectations and stays on track",
      socials: {
        linkedin: "#",
        twitter: "#",
        email: "#"
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
    >
      {teamMembers.map((member) => (
        <motion.div
          key={member.id}
          variants={itemVariants}
          className="text-center group"
          whileHover={{ translateY: -8 }}
        >
          {/* Avatar with gradient border */}
          <div className="mb-4 relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 group-hover:shadow-2xl transition-shadow">
            <div className="bg-white rounded-2xl p-12 group-hover:scale-105 transition-transform duration-300">
              <div className="text-5xl">{member.image}</div>
            </div>
          </div>

          {/* Role */}
          <p className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text font-bold text-sm mb-3">
            {member.role}
          </p>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{member.bio}</p>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {member.socials.github && (
              <motion.a 
                href={member.socials.github} 
                className="text-slate-400 hover:text-slate-900 transition-colors"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Github className="w-5 h-5" />
              </motion.a>
            )}
            {member.socials.linkedin && (
              <motion.a 
                href={member.socials.linkedin} 
                className="text-slate-400 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
            )}
            {member.socials.twitter && (
              <motion.a 
                href={member.socials.twitter} 
                className="text-slate-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            )}
            {member.socials.email && (
              <motion.a 
                href={member.socials.email} 
                className="text-slate-400 hover:text-red-500 transition-colors"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            )}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TeamGrid;
