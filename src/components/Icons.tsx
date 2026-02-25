'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faVideo,
  faCode,
  faLaptopCode,
  faClock,
  faCheckCircle,
  faTimesCircle,
  faBriefcase,
  faChevronRight,
  faChevronLeft,
  faChevronDown,
  faChevronUp,
  faBook,
  faGraduationCap,
  faLightbulb,
  faExclamationTriangle,
  faQuestionCircle,
  faPlayCircle,
  faPause,
  faRedo,
  faStar,
  faStarHalfAlt,
  faBookOpen,
  faList,
  faListOl,
  faClipboardCheck,
  faClipboardList,
  faTasks,
  faChartLine,
  faRocket,
  faCog,
  faTerminal,
  faDatabase,
  faTable,
  faNetworkWired,
  faProjectDiagram,
  faSitemap,
  faSearch,
  faSearchPlus,
  faFilter,
  faSort,
  faSortAmountDown,
  faSortAmountUp,
  faLayerGroup,
  faCubes,
  faCube,
  faMemory,
  faMicrochip,
  faBug,
  faShieldAlt,
  faLock,
  faUnlock,
  faLink,
  faUnlink,
  faArrowRight,
  faArrowLeft,
  faArrowUp,
  faArrowDown,
  faExternalLinkAlt,
  faCopy,
  faCheck,
  faTimes,
  faInfoCircle,
  faExclamationCircle,
  faPlus,
  faMinus,
  faEdit,
  faTrash,
  faSave,
  faDownload,
  faUpload,
  faHome,
  faUser,
  faUsers,
  faBuilding,
  faIndustry,
  faGlobe,
  faMapMarkerAlt,
  faCalendar,
  faCalendarAlt,
  faHourglassHalf,
  faBolt,
  faFire,
  faTrophy,
  faMedal,
  faAward,
  faCertificate,
  faBullseye,
  faRobot,
  faThumbsUp,
  faThumbsDown,
  faHeart,
  faComment,
  faComments,
  faEnvelope,
  faBell,
  faBookmark,
  faTag,
  faTags,
  faHashtag,
  faPercent,
  faEquals,
  faNotEqual,
  faGreaterThan,
  faLessThan,
  faDivide,
  faTimes as faMultiply,
  faCalculator,
  faInfinity,
  faRandom,
  faSyncAlt,
  faHistory,
  faStepForward,
  faStepBackward,
  faFastForward,
  faFastBackward,
  faEye,
  faEyeSlash,
  faExpand,
  faCompress,
  faWindowMaximize,
  faWindowMinimize,
  faPalette,
  faPaintBrush,
  faCircle,
  faSquare,
  faCaretRight,
  faCaretDown,
  faAngleRight,
  faAngleLeft,
  faAngleUp,
  faAngleDown,
  faBars,
  faEllipsisH,
  faEllipsisV,
  faGripVertical,
  faGripHorizontal,
  faSignal,
  faPaperPlane,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';

import {
  faStar as faStarRegular,
  faCircle as faCircleRegular,
  faSquare as faSquareRegular,
  faClock as faClockRegular,
  faCheckCircle as faCheckCircleRegular,
  faTimesCircle as faTimesCircleRegular,
  faQuestionCircle as faQuestionCircleRegular,
  faPlayCircle as faPlayCircleRegular,
  faBookmark as faBookmarkRegular,
  faHeart as faHeartRegular,
  faComment as faCommentRegular,
  faEnvelope as faEnvelopeRegular,
  faBell as faBellRegular,
  faEye as faEyeRegular,
  faFile as faFileRegular,
  faFolder as faFolderRegular,
  faFolderOpen as faFolderOpenRegular,
  faLightbulb as faLightbulbRegular,
} from '@fortawesome/free-regular-svg-icons';

// Icon type with size support
interface IconProps {
  className?: string;
  size?: 'xs' | 'sm' | 'lg' | 'xl' | '2x' | '3x' | '4x';
}

// Export reusable icon components
export const Icon = {
  // Navigation
  ChevronRight: (props: IconProps) => <FontAwesomeIcon icon={faChevronRight} {...props} />,
  ChevronLeft: (props: IconProps) => <FontAwesomeIcon icon={faChevronLeft} {...props} />,
  ChevronDown: (props: IconProps) => <FontAwesomeIcon icon={faChevronDown} {...props} />,
  ChevronUp: (props: IconProps) => <FontAwesomeIcon icon={faChevronUp} {...props} />,
  ArrowRight: (props: IconProps) => <FontAwesomeIcon icon={faArrowRight} {...props} />,
  ArrowLeft: (props: IconProps) => <FontAwesomeIcon icon={faArrowLeft} {...props} />,
  ArrowUp: (props: IconProps) => <FontAwesomeIcon icon={faArrowUp} {...props} />,
  ArrowDown: (props: IconProps) => <FontAwesomeIcon icon={faArrowDown} {...props} />,
  CaretRight: (props: IconProps) => <FontAwesomeIcon icon={faCaretRight} {...props} />,
  CaretDown: (props: IconProps) => <FontAwesomeIcon icon={faCaretDown} {...props} />,
  AngleRight: (props: IconProps) => <FontAwesomeIcon icon={faAngleRight} {...props} />,
  AngleLeft: (props: IconProps) => <FontAwesomeIcon icon={faAngleLeft} {...props} />,
  ExternalLink: (props: IconProps) => <FontAwesomeIcon icon={faExternalLinkAlt} {...props} />,
  Home: (props: IconProps) => <FontAwesomeIcon icon={faHome} {...props} />,
  Menu: (props: IconProps) => <FontAwesomeIcon icon={faBars} {...props} />,
  
  // Learning & Education
  Video: (props: IconProps) => <FontAwesomeIcon icon={faVideo} {...props} />,
  PlayCircle: (props: IconProps) => <FontAwesomeIcon icon={faPlayCircle} {...props} />,
  PlayCircleOutline: (props: IconProps) => <FontAwesomeIcon icon={faPlayCircleRegular} {...props} />,
  Pause: (props: IconProps) => <FontAwesomeIcon icon={faPause} {...props} />,
  Book: (props: IconProps) => <FontAwesomeIcon icon={faBook} {...props} />,
  BookOpen: (props: IconProps) => <FontAwesomeIcon icon={faBookOpen} {...props} />,
  GraduationCap: (props: IconProps) => <FontAwesomeIcon icon={faGraduationCap} {...props} />,
  Lightbulb: (props: IconProps) => <FontAwesomeIcon icon={faLightbulb} {...props} />,
  LightbulbOutline: (props: IconProps) => <FontAwesomeIcon icon={faLightbulbRegular} {...props} />,
  
  // Code & Technical
  Code: (props: IconProps) => <FontAwesomeIcon icon={faCode} {...props} />,
  LaptopCode: (props: IconProps) => <FontAwesomeIcon icon={faLaptopCode} {...props} />,
  Terminal: (props: IconProps) => <FontAwesomeIcon icon={faTerminal} {...props} />,
  Bug: (props: IconProps) => <FontAwesomeIcon icon={faBug} {...props} />,
  Database: (props: IconProps) => <FontAwesomeIcon icon={faDatabase} {...props} />,
  Table: (props: IconProps) => <FontAwesomeIcon icon={faTable} {...props} />,
  Memory: (props: IconProps) => <FontAwesomeIcon icon={faMemory} {...props} />,
  Microchip: (props: IconProps) => <FontAwesomeIcon icon={faMicrochip} {...props} />,
  Cog: (props: IconProps) => <FontAwesomeIcon icon={faCog} {...props} />,
  
  // Data Structures
  Network: (props: IconProps) => <FontAwesomeIcon icon={faNetworkWired} {...props} />,
  ProjectDiagram: (props: IconProps) => <FontAwesomeIcon icon={faProjectDiagram} {...props} />,
  Sitemap: (props: IconProps) => <FontAwesomeIcon icon={faSitemap} {...props} />,
  LayerGroup: (props: IconProps) => <FontAwesomeIcon icon={faLayerGroup} {...props} />,
  Cubes: (props: IconProps) => <FontAwesomeIcon icon={faCubes} {...props} />,
  Cube: (props: IconProps) => <FontAwesomeIcon icon={faCube} {...props} />,
  Link: (props: IconProps) => <FontAwesomeIcon icon={faLink} {...props} />,
  Unlink: (props: IconProps) => <FontAwesomeIcon icon={faUnlink} {...props} />,
  
  // Algorithms & Search
  Search: (props: IconProps) => <FontAwesomeIcon icon={faSearch} {...props} />,
  SearchPlus: (props: IconProps) => <FontAwesomeIcon icon={faSearchPlus} {...props} />,
  Filter: (props: IconProps) => <FontAwesomeIcon icon={faFilter} {...props} />,
  Sort: (props: IconProps) => <FontAwesomeIcon icon={faSort} {...props} />,
  SortDown: (props: IconProps) => <FontAwesomeIcon icon={faSortAmountDown} {...props} />,
  SortUp: (props: IconProps) => <FontAwesomeIcon icon={faSortAmountUp} {...props} />,
  Random: (props: IconProps) => <FontAwesomeIcon icon={faRandom} {...props} />,
  Sync: (props: IconProps) => <FontAwesomeIcon icon={faSyncAlt} {...props} />,
  
  // Time & Progress
  Clock: (props: IconProps) => <FontAwesomeIcon icon={faClock} {...props} />,
  ClockOutline: (props: IconProps) => <FontAwesomeIcon icon={faClockRegular} {...props} />,
  Hourglass: (props: IconProps) => <FontAwesomeIcon icon={faHourglassHalf} {...props} />,
  History: (props: IconProps) => <FontAwesomeIcon icon={faHistory} {...props} />,
  Calendar: (props: IconProps) => <FontAwesomeIcon icon={faCalendar} {...props} />,
  CalendarAlt: (props: IconProps) => <FontAwesomeIcon icon={faCalendarAlt} {...props} />,
  ChartLine: (props: IconProps) => <FontAwesomeIcon icon={faChartLine} {...props} />,
  Rocket: (props: IconProps) => <FontAwesomeIcon icon={faRocket} {...props} />,
  
  // Status & Feedback
  Check: (props: IconProps) => <FontAwesomeIcon icon={faCheck} {...props} />,
  CheckCircle: (props: IconProps) => <FontAwesomeIcon icon={faCheckCircle} {...props} />,
  CheckCircleOutline: (props: IconProps) => <FontAwesomeIcon icon={faCheckCircleRegular} {...props} />,
  Times: (props: IconProps) => <FontAwesomeIcon icon={faTimes} {...props} />,
  TimesCircle: (props: IconProps) => <FontAwesomeIcon icon={faTimesCircle} {...props} />,
  TimesCircleOutline: (props: IconProps) => <FontAwesomeIcon icon={faTimesCircleRegular} {...props} />,
  Warning: (props: IconProps) => <FontAwesomeIcon icon={faExclamationTriangle} {...props} />,
  ExclamationCircle: (props: IconProps) => <FontAwesomeIcon icon={faExclamationCircle} {...props} />,
  Info: (props: IconProps) => <FontAwesomeIcon icon={faInfoCircle} {...props} />,
  InfoCircle: (props: IconProps) => <FontAwesomeIcon icon={faInfoCircle} {...props} />,
  Question: (props: IconProps) => <FontAwesomeIcon icon={faQuestionCircle} {...props} />,
  QuestionOutline: (props: IconProps) => <FontAwesomeIcon icon={faQuestionCircleRegular} {...props} />,
  Signal: (props: IconProps) => <FontAwesomeIcon icon={faSignal} {...props} />,
  PaperPlane: (props: IconProps) => <FontAwesomeIcon icon={faPaperPlane} {...props} />,
  
  // Quiz & Assessment
  Tasks: (props: IconProps) => <FontAwesomeIcon icon={faTasks} {...props} />,
  ClipboardCheck: (props: IconProps) => <FontAwesomeIcon icon={faClipboardCheck} {...props} />,
  ClipboardList: (props: IconProps) => <FontAwesomeIcon icon={faClipboardList} {...props} />,
  List: (props: IconProps) => <FontAwesomeIcon icon={faList} {...props} />,
  ListOl: (props: IconProps) => <FontAwesomeIcon icon={faListOl} {...props} />,
  
  // Ratings & Achievements
  Star: (props: IconProps) => <FontAwesomeIcon icon={faStar} {...props} />,
  StarOutline: (props: IconProps) => <FontAwesomeIcon icon={faStarRegular} {...props} />,
  StarHalf: (props: IconProps) => <FontAwesomeIcon icon={faStarHalfAlt} {...props} />,
  Trophy: (props: IconProps) => <FontAwesomeIcon icon={faTrophy} {...props} />,
  Medal: (props: IconProps) => <FontAwesomeIcon icon={faMedal} {...props} />,
  Award: (props: IconProps) => <FontAwesomeIcon icon={faAward} {...props} />,
  Certificate: (props: IconProps) => <FontAwesomeIcon icon={faCertificate} {...props} />,
  Bolt: (props: IconProps) => <FontAwesomeIcon icon={faBolt} {...props} />,
  Fire: (props: IconProps) => <FontAwesomeIcon icon={faFire} {...props} />,
  Bullseye: (props: IconProps) => <FontAwesomeIcon icon={faBullseye} {...props} />,
  Robot: (props: IconProps) => <FontAwesomeIcon icon={faRobot} {...props} />,
  
  // Business & Real-World
  Briefcase: (props: IconProps) => <FontAwesomeIcon icon={faBriefcase} {...props} />,
  Building: (props: IconProps) => <FontAwesomeIcon icon={faBuilding} {...props} />,
  Industry: (props: IconProps) => <FontAwesomeIcon icon={faIndustry} {...props} />,
  Globe: (props: IconProps) => <FontAwesomeIcon icon={faGlobe} {...props} />,
  User: (props: IconProps) => <FontAwesomeIcon icon={faUser} {...props} />,
  Users: (props: IconProps) => <FontAwesomeIcon icon={faUsers} {...props} />,
  MapMarker: (props: IconProps) => <FontAwesomeIcon icon={faMapMarkerAlt} {...props} />,
  
  // Security
  Shield: (props: IconProps) => <FontAwesomeIcon icon={faShieldAlt} {...props} />,
  Lock: (props: IconProps) => <FontAwesomeIcon icon={faLock} {...props} />,
  Unlock: (props: IconProps) => <FontAwesomeIcon icon={faUnlock} {...props} />,
  
  // Actions
  Plus: (props: IconProps) => <FontAwesomeIcon icon={faPlus} {...props} />,
  Minus: (props: IconProps) => <FontAwesomeIcon icon={faMinus} {...props} />,
  Edit: (props: IconProps) => <FontAwesomeIcon icon={faEdit} {...props} />,
  Trash: (props: IconProps) => <FontAwesomeIcon icon={faTrash} {...props} />,
  Save: (props: IconProps) => <FontAwesomeIcon icon={faSave} {...props} />,
  Copy: (props: IconProps) => <FontAwesomeIcon icon={faCopy} {...props} />,
  Download: (props: IconProps) => <FontAwesomeIcon icon={faDownload} {...props} />,
  Upload: (props: IconProps) => <FontAwesomeIcon icon={faUpload} {...props} />,
  Redo: (props: IconProps) => <FontAwesomeIcon icon={faRedo} {...props} />,
  
  // View Controls
  Eye: (props: IconProps) => <FontAwesomeIcon icon={faEye} {...props} />,
  EyeOutline: (props: IconProps) => <FontAwesomeIcon icon={faEyeRegular} {...props} />,
  EyeSlash: (props: IconProps) => <FontAwesomeIcon icon={faEyeSlash} {...props} />,
  Expand: (props: IconProps) => <FontAwesomeIcon icon={faExpand} {...props} />,
  Compress: (props: IconProps) => <FontAwesomeIcon icon={faCompress} {...props} />,
  
  // Social & Communication
  Heart: (props: IconProps) => <FontAwesomeIcon icon={faHeart} {...props} />,
  HeartOutline: (props: IconProps) => <FontAwesomeIcon icon={faHeartRegular} {...props} />,
  ThumbsUp: (props: IconProps) => <FontAwesomeIcon icon={faThumbsUp} {...props} />,
  ThumbsDown: (props: IconProps) => <FontAwesomeIcon icon={faThumbsDown} {...props} />,
  Comment: (props: IconProps) => <FontAwesomeIcon icon={faComment} {...props} />,
  Comments: (props: IconProps) => <FontAwesomeIcon icon={faComments} {...props} />,
  Bookmark: (props: IconProps) => <FontAwesomeIcon icon={faBookmark} {...props} />,
  BookmarkOutline: (props: IconProps) => <FontAwesomeIcon icon={faBookmarkRegular} {...props} />,
  Bell: (props: IconProps) => <FontAwesomeIcon icon={faBell} {...props} />,
  Envelope: (props: IconProps) => <FontAwesomeIcon icon={faEnvelope} {...props} />,
  
  // Tags & Categories
  Tag: (props: IconProps) => <FontAwesomeIcon icon={faTag} {...props} />,
  Tags: (props: IconProps) => <FontAwesomeIcon icon={faTags} {...props} />,
  Hashtag: (props: IconProps) => <FontAwesomeIcon icon={faHashtag} {...props} />,
  
  // Math & Calculations
  Calculator: (props: IconProps) => <FontAwesomeIcon icon={faCalculator} {...props} />,
  Infinity: (props: IconProps) => <FontAwesomeIcon icon={faInfinity} {...props} />,
  Percent: (props: IconProps) => <FontAwesomeIcon icon={faPercent} {...props} />,
  
  // Files & Folders
  File: (props: IconProps) => <FontAwesomeIcon icon={faFileRegular} {...props} />,
  Folder: (props: IconProps) => <FontAwesomeIcon icon={faFolderRegular} {...props} />,
  FolderOpen: (props: IconProps) => <FontAwesomeIcon icon={faFolderOpenRegular} {...props} />,
  
  // Media Controls
  StepForward: (props: IconProps) => <FontAwesomeIcon icon={faStepForward} {...props} />,
  StepBackward: (props: IconProps) => <FontAwesomeIcon icon={faStepBackward} {...props} />,
  FastForward: (props: IconProps) => <FontAwesomeIcon icon={faFastForward} {...props} />,
  FastBackward: (props: IconProps) => <FontAwesomeIcon icon={faFastBackward} {...props} />,
  
  // Shapes
  Circle: (props: IconProps) => <FontAwesomeIcon icon={faCircle} {...props} />,
  CircleOutline: (props: IconProps) => <FontAwesomeIcon icon={faCircleRegular} {...props} />,
  Square: (props: IconProps) => <FontAwesomeIcon icon={faSquare} {...props} />,
  SquareOutline: (props: IconProps) => <FontAwesomeIcon icon={faSquareRegular} {...props} />,
  
  // Misc
  EllipsisH: (props: IconProps) => <FontAwesomeIcon icon={faEllipsisH} {...props} />,
  EllipsisV: (props: IconProps) => <FontAwesomeIcon icon={faEllipsisV} {...props} />,
  GripVertical: (props: IconProps) => <FontAwesomeIcon icon={faGripVertical} {...props} />,
  GripHorizontal: (props: IconProps) => <FontAwesomeIcon icon={faGripHorizontal} {...props} />,
  Palette: (props: IconProps) => <FontAwesomeIcon icon={faPalette} {...props} />,
};

// Helper for difficulty badge icons
export function getDifficultyIcon(difficulty: 'beginner' | 'intermediate' | 'advanced') {
  switch (difficulty) {
    case 'beginner':
      return <Icon.Star className="text-green-400" />;
    case 'intermediate':
      return <><Icon.Star className="text-yellow-400" /><Icon.Star className="text-yellow-400" /></>;
    case 'advanced':
      return <><Icon.Star className="text-red-400" /><Icon.Star className="text-red-400" /><Icon.Star className="text-red-400" /></>;
  }
}

// Helper for status icons
export function getStatusIcon(status: 'success' | 'error' | 'warning' | 'info') {
  switch (status) {
    case 'success':
      return <Icon.CheckCircle className="text-green-400" />;
    case 'error':
      return <Icon.TimesCircle className="text-red-400" />;
    case 'warning':
      return <Icon.Warning className="text-yellow-400" />;
    case 'info':
      return <Icon.Info className="text-blue-400" />;
  }
}

export default Icon;
