import { SiGithub, SiLinkedin, SiLeetcode, SiX } from 'react-icons/si'
import { profile } from './content'

export const socialLinks = [
  { href: profile.socials.github, label: 'GitHub', Icon: SiGithub },
  { href: profile.socials.linkedin, label: 'LinkedIn', Icon: SiLinkedin },
  { href: profile.socials.leetcode, label: 'LeetCode', Icon: SiLeetcode },
  { href: profile.socials.x, label: 'X', Icon: SiX },
]
