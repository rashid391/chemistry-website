import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, Eye, Hand, Flame, Droplets, Zap, Search, Filter, CheckCircle, XCircle, Info, BookOpen, Users, Home } from 'lucide-react';

interface SafetyRule {
  id: string;
  title: string;
  category: 'personal' | 'equipment' | 'chemical' | 'emergency' | 'waste';
  priority: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  doList: string[];
  dontList: string[];
  icon: React.ElementType;
  consequences: string[];
  equipment?: string[];
}

const safetyRules: SafetyRule[] = [
  {
    id: '1',
    title: 'Personal Protective Equipment (PPE)',
    category: 'personal',
    priority: 'critical',
    description: 'Always wear appropriate PPE when working in the laboratory',
    icon: Eye,
    doList: [
      'Wear safety goggles at all times',
      'Use lab coat to protect clothing',
      'Wear closed-toe shoes',
      'Use gloves when handling chemicals',
      'Tie back long hair',
      'Remove jewelry that could catch on equipment'
    ],
    dontList: [
      'Never work without eye protection',
      'Don\'t wear sandals or open-toed shoes',
      'Avoid loose clothing that could catch fire',
      'Don\'t wear contact lenses with certain chemicals'
    ],
    consequences: [
      'Eye damage or blindness from splashes',
      'Skin burns or chemical absorption',
      'Clothing damage and personal injury',
      'Tripping hazards from loose clothing'
    ],
    equipment: ['Safety goggles', 'Lab coat', 'Nitrile gloves', 'Closed-toe shoes']
  },
  {
    id: '2',
    title: 'Chemical Handling',
    category: 'chemical',
    priority: 'critical',
    description: 'Proper handling and storage of chemicals is essential for safety',
    icon: Droplets,
    doList: [
      'Read MSDS before using new chemicals',
      'Label all containers clearly',
      'Use fume hoods for volatile chemicals',
      'Store chemicals properly',
      'Use secondary containment',
      'Keep chemicals away from food and drinks'
    ],
    dontList: [
      'Never taste or smell chemicals directly',
      'Don\'t mix chemicals unless instructed',
      'Avoid storing incompatible chemicals together',
      'Don\'t use damaged containers'
    ],
    consequences: [
      'Chemical burns and poisoning',
      'Toxic gas release',
      'Fire and explosion hazards',
      'Environmental contamination'
    ],
    equipment: ['MSDS sheets', 'Fume hood', 'Chemical storage cabinets', 'Spill kits']
  },
  {
    id: '3',
    title: 'Fire Safety',
    category: 'emergency',
    priority: 'high',
    description: 'Know fire safety procedures and equipment locations',
    icon: Flame,
    doList: [
      'Know fire extinguisher locations',
      'Learn the PASS method for extinguishers',
      'Keep flammable materials away from heat',
      'Use proper waste disposal for flammable materials',
      'Know evacuation routes',
      'Test fire alarms regularly'
    ],
    dontList: [
      'Don\'t use water on grease or electrical fires',
      'Never block fire exits or equipment',
      'Avoid overloading electrical outlets',
      'Don\'t store flammable materials near heat sources'
    ],
    consequences: [
      'Rapid fire spread',
      'Inability to extinguish fires properly',
      'Trapped during emergency',
      'Property damage and injury'
    ],
    equipment: ['Fire extinguishers', 'Fire blanket', 'Emergency shower', 'Eye wash station']
  },
  {
    id: '4',
    title: 'Equipment Safety',
    category: 'equipment',
    priority: 'high',
    description: 'Proper use and maintenance of laboratory equipment',
    icon: Zap,
    doList: [
      'Inspect equipment before use',
      'Follow manufacturer instructions',
      'Clean equipment after use',
      'Report damaged equipment immediately',
      'Use equipment only for intended purpose',
      'Ensure proper ventilation for equipment'
    ],
    dontList: [
      'Don\'t use damaged equipment',
      'Avoid modifying equipment without authorization',
      'Don\'t overload equipment beyond capacity',
      'Never leave equipment unattended while running'
    ],
    consequences: [
      'Equipment failure and injury',
      'Electrical shock',
      'Chemical spills and exposure',
      'Poor experimental results'
    ],
    equipment: ['Ground fault circuit interrupters', 'Equipment maintenance logs', 'Safety shields']
  },
  {
    id: '5',
    title: 'Emergency Procedures',
    category: 'emergency',
    priority: 'critical',
    description: 'Know how to respond to laboratory emergencies',
    icon: AlertTriangle,
    doList: [
      'Know emergency phone numbers',
      'Learn first aid procedures',
      'Know location of safety equipment',
      'Practice emergency drills',
      'Keep emergency exits clear',
      'Report all incidents immediately'
    ],
    dontList: [
      'Don\'t panic during emergencies',
      'Never ignore safety alarms',
      'Don\'t delay reporting incidents',
      'Avoid attempting heroic rescue efforts'
    ],
    consequences: [
      'Delayed medical treatment',
      'Escalation of emergency situations',
      'Increased injury severity',
      'Legal and regulatory violations'
    ],
    equipment: ['First aid kit', 'Emergency phone', 'Safety shower', 'Eye wash station']
  },
  {
    id: '6',
    title: 'Waste Disposal',
    category: 'waste',
    priority: 'high',
    description: 'Proper disposal of chemical and biological waste',
    icon: Home,
    doList: [
      'Segregate waste types properly',
      'Label waste containers clearly',
      'Follow institutional waste procedures',
      'Use appropriate waste containers',
      'Keep waste areas clean',
      'Document waste disposal'
    ],
    dontList: [
      'Never pour chemicals down drain unless authorized',
      'Don\'t mix different waste types',
      'Avoid overfilling waste containers',
      'Don\'t dispose of hazardous waste in regular trash'
    ],
    consequences: [
      'Environmental pollution',
      'Regulatory violations and fines',
      'Health hazards to waste handlers',
      'Chemical reactions in waste containers'
    ],
    equipment: ['Waste segregation containers', 'Biohazard containers', 'Sharps containers']
  }
];

const LaboratorySafety: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedRule, setExpandedRule] = useState<string | null>(null);

  const filteredRules = safetyRules.filter(rule => {
    const matchesSearch = rule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rule.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || rule.category === selectedCategory;
    const matchesPriority = selectedPriority === 'all' || rule.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      case 'high': return 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/20';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'low': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'personal': return Eye;
      case 'equipment': return Zap;
      case 'chemical': return Droplets;
      case 'emergency': return AlertTriangle;
      case 'waste': return Home;
      default: return Shield;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'personal': return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20';
      case 'equipment': return 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/20';
      case 'chemical': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'emergency': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      case 'waste': return 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Laboratory Safety Guide</h2>
          <p className="text-gray-600 dark:text-gray-300">Essential safety protocols for chemistry laboratories</p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search safety rules, equipment, or procedures..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              <option value="personal">Personal Safety</option>
              <option value="equipment">Equipment Safety</option>
              <option value="chemical">Chemical Safety</option>
              <option value="emergency">Emergency Procedures</option>
              <option value="waste">Waste Disposal</option>
            </select>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Safety Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRules.map((rule) => {
            const Icon = rule.icon;
            const isExpanded = expandedRule === rule.id;
            
            return (
              <motion.div
                key={rule.id}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden"
              >
                <div
                  onClick={() => setExpandedRule(isExpanded ? null : rule.id)}
                  className="p-4 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getCategoryColor(rule.category)}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{rule.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{rule.description}</p>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(rule.priority)}`}>
                      {rule.priority}
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-gray-200 dark:border-gray-600"
                    >
                      <div className="p-4 space-y-4">
                        {/* Do List */}
                        <div>
                          <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" />
                            Always Do:
                          </h4>
                          <ul className="space-y-1">
                            {rule.doList.map((item, index) => (
                              <li key={index} className="text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Don't List */}
                        <div>
                          <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                            <XCircle className="w-4 h-4" />
                            Never Do:
                          </h4>
                          <ul className="space-y-1">
                            {rule.dontList.map((item, index) => (
                              <li key={index} className="text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Consequences */}
                        <div>
                          <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" />
                            Potential Consequences:
                          </h4>
                          <ul className="space-y-1">
                            {rule.consequences.map((consequence, index) => (
                              <li key={index} className="text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2">
                                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                                {consequence}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Required Equipment */}
                        {rule.equipment && (
                          <div>
                            <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2 flex items-center gap-2">
                              <Shield className="w-4 h-4" />
                              Required Equipment:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {rule.equipment.map((item, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full text-xs">
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Emergency Quick Reference */}
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Emergency Quick Reference
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Fire Emergency</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>1. R.A.C.E: Rescue, Alarm, Confine, Extinguish</li>
                <li>2. Use appropriate extinguisher</li>
                <li>3. Evacuate if necessary</li>
                <li>4. Call emergency services</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Chemical Spill</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>1. Evacuate area if needed</li>
                <li>2. Wear appropriate PPE</li>
                <li>3. Contain the spill</li>
                <li>4. Use spill kit or call for help</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Medical Emergency</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>1. Call emergency services</li>
                <li>2. Provide first aid if trained</li>
                <li>3. Use safety shower/eye wash</li>
                <li>4. Document the incident</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-3">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Evacuation</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>1. Follow evacuation routes</li>
                <li>2. Don't use elevators</li>
                <li>3. Assist others if safe</li>
                <li>4. Assembly at designated point</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-300">Laboratory Safety Best Practices:</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-300 mt-2 space-y-1">
                <li>Always prioritize safety over experimental results</li>
                <li>Never work alone in the laboratory</li>
                <li>Keep your workspace clean and organized</li>
                <li>Stay alert and aware of your surroundings</li>
                <li>Report all incidents, even minor ones</li>
                <li>Regular safety training is essential</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LaboratorySafety;
