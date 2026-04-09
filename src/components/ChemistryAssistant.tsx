import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, Bot, User, Sparkles, BookOpen, Atom } from 'lucide-react';
import { Element } from '../types/element';
import elementsData from '../data/elements.json';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface KnowledgeBase {
  [key: string]: {
    answer: string;
    category: string;
    related?: string[];
  };
}

const ChemistryAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m your AI Chemistry Assistant. I can help you with:\n\n**Element Information**: Ask about any element (e.g., "Tell me about Oxygen")\n**Chemistry Concepts**: "What is valency of Carbon?"\n**Properties**: "What are the properties of water?"\n**Reactions**: "Explain chemical bonding"\n**Comparisons**: "Compare Sodium and Potassium"\n\nI have information about all 118 elements! How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const allElements: Element[] = (elementsData as unknown) as Element[];

  const knowledgeBase: KnowledgeBase = {
    'valency of carbon': {
      answer: 'Carbon has a valency of 4. This means it can form 4 covalent bonds with other atoms. Carbon\'s tetravalent nature allows it to form long chains and complex structures, making it the basis of organic chemistry.',
      category: 'Atomic Structure',
      related: ['carbon', 'covalent bonds', 'organic chemistry']
    },
    'carbon': {
      answer: 'Carbon (C) is a nonmetal element with atomic number 6. It\'s the basis of all organic life and can form 4 covalent bonds. Carbon exists in several allotropes including diamond, graphite, and fullerenes.',
      category: 'Elements',
      related: ['valency of carbon', 'diamond', 'graphite', 'organic chemistry']
    },
    'chemical bonding': {
      answer: 'Chemical bonding is the attraction between atoms that enables the formation of chemical substances. The main types are:\n\n1. **Ionic Bonds**: Transfer of electrons between metal and non-metal atoms\n2. **Covalent Bonds**: Sharing of electrons between non-metal atoms\n3. **Metallic Bonds**: Sea of delocalized electrons in metals\n4. **Hydrogen Bonds**: Weak attractions between hydrogen and electronegative atoms',
      category: 'Chemical Bonding',
      related: ['ionic bonds', 'covalent bonds', 'metallic bonds', 'hydrogen bonds']
    },
    'ionic bonds': {
      answer: 'Ionic bonds form when one atom transfers electrons to another. This creates positively charged ions (cations) and negatively charged ions (anions) that attract each other. Common in compounds like NaCl (table salt) and MgO.',
      category: 'Chemical Bonding',
      related: ['chemical bonding', 'covalent bonds', 'electrons', 'ions']
    },
    'covalent bonds': {
      answer: 'Covalent bonds form when atoms share electrons. This typically occurs between non-metal atoms. Examples include H2O (water), CO2 (carbon dioxide), and CH4 (methane). Covalent bonds can be single, double, or triple.',
      category: 'Chemical Bonding',
      related: ['chemical bonding', 'ionic bonds', 'electrons', 'molecules']
    },
    'water': {
      answer: 'Water (H2O) is a polar covalent compound essential for life. Key properties:\n\n- **Universal solvent**: Dissolves many substances\n- **High specific heat**: Resists temperature changes\n- **Cohesion and adhesion**: Water molecules stick together and to other surfaces\n- **Density anomaly**: Ice is less dense than liquid water\n- **pH neutral**: Pure water has pH 7',
      category: 'Compounds',
      related: ['hydrogen bonding', 'polarity', 'solvent', 'pH']
    },
    'periodic table': {
      answer: 'The periodic table organizes all 118 known elements by increasing atomic number and recurring chemical properties. Key features:\n\n- **Groups** (columns): Elements with similar properties\n- **Periods** (rows): Elements with the same number of electron shells\n- **Blocks**: s, p, d, and f blocks based on electron configuration\n- **Trends**: Atomic radius, electronegativity, and ionization energy patterns',
      category: 'Periodic Table',
      related: ['elements', 'atomic number', 'groups', 'periods']
    },
    'atomic number': {
      answer: 'Atomic number is the number of protons in an atom\'s nucleus. It defines the element and determines its chemical properties. For example, hydrogen has atomic number 1, carbon has 6, and oxygen has 8.',
      category: 'Atomic Structure',
      related: ['protons', 'electrons', 'periodic table', 'elements']
    },
    'electrons': {
      answer: 'Electrons are negatively charged particles that orbit the nucleus of an atom. They determine chemical bonding and reactivity. Key concepts:\n\n- **Valence electrons**: Outermost electrons involved in bonding\n- **Electron configuration**: Arrangement of electrons in shells\n- **Octet rule**: Atoms tend to have 8 valence electrons\n- **Lewis structures**: Diagrams showing valence electrons',
      category: 'Atomic Structure',
      related: ['atomic number', 'valence electrons', 'chemical bonding', 'lewis structures']
    },
    'ph': {
      answer: 'pH measures how acidic or basic a solution is:\n\n- **pH 0-6**: Acidic solutions\n- **pH 7**: Neutral (pure water)\n- **pH 8-14**: Basic (alkaline) solutions\n\npH is calculated as: pH = -log[H+]\nEach unit represents a 10-fold change in hydrogen ion concentration.',
      category: 'Acids and Bases',
      related: ['acids', 'bases', 'hydrogen ions', 'neutralization']
    },
    'acids': {
      answer: 'Acids are substances that donate protons (H+) or accept electron pairs. Properties:\n\n- **Sour taste** (like citrus fruits)\n- **Turn blue litmus red**\n- **React with metals** to produce hydrogen gas\n- **pH less than 7**\n- **Examples**: HCl, H2SO4, acetic acid',
      category: 'Acids and Bases',
      related: ['bases', 'pH', 'protons', 'neutralization']
    },
    'bases': {
      answer: 'Bases are substances that accept protons (H+) or donate electron pairs. Properties:\n\n- **Bitter taste** and **slippery feel**\n- **Turn red litmus blue**\n- **pH greater than 7**\n- **Examples**: NaOH, KOH, NH3',
      category: 'Acids and Bases',
      related: ['acids', 'pH', 'hydroxide ions', 'neutralization']
    },
    'mole': {
      answer: 'A mole is a unit used to measure the amount of substance. One mole contains exactly 6.022 × 10²³ particles (Avogadro\'s number). Uses:\n\n- **Converting between mass and number of particles**\n- **Calculating concentrations**\n- **Stoichiometry calculations**\n\nFormula: n = m/M where n = moles, m = mass, M = molar mass',
      category: 'Chemical Calculations',
      related: ['molar mass', 'avogadro\'s number', 'stoichiometry', 'concentration']
    },
    'stoichiometry': {
      answer: 'Stoichiometry is the quantitative relationship between reactants and products in chemical reactions. It uses balanced chemical equations to:\n\n- **Calculate reactant and product amounts**\n- **Determine limiting reactants**\n- **Predict yields**\n\nBased on the law of conservation of mass.',
      category: 'Chemical Calculations',
      related: ['balanced equations', 'limiting reactant', 'yield', 'conservation of mass']
    },
    'organic chemistry': {
      answer: 'Organic chemistry is the study of carbon-containing compounds. Key areas:\n\n- **Hydrocarbons**: Compounds with only C and H\n- **Functional groups**: Specific atom arrangements that determine properties\n- **Polymers**: Large molecules made of repeating units\n- **Biomolecules**: Organic compounds in living systems\n\nCarbon\'s ability to form 4 bonds makes organic chemistry incredibly diverse.',
      category: 'Organic Chemistry',
      related: ['carbon', 'hydrocarbons', 'functional groups', 'polymers']
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findElement = (query: string): Element | null => {
    const normalizedQuery = query.toLowerCase().trim();
    
    // Direct element name match
    let element = allElements.find(el => 
      el.name.toLowerCase() === normalizedQuery ||
      el.symbol.toLowerCase() === normalizedQuery
    );
    
    if (element) return element;
    
    // Partial name match
    element = allElements.find(el => 
      el.name.toLowerCase().includes(normalizedQuery) ||
      normalizedQuery.includes(el.name.toLowerCase())
    );
    
    if (element) return element;
    
    // Symbol match
    element = allElements.find(el => 
      el.symbol.toLowerCase().includes(normalizedQuery) ||
      normalizedQuery.includes(el.symbol.toLowerCase())
    );
    
    return element;
  };

  const getElementInfo = (element: Element): string => {
    return `**${element.name} (${element.symbol})**

**Basic Information:**
- Atomic Number: ${element.number}
- Atomic Mass: ${element.mass.toFixed(3)} u
- Category: ${element.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
- Period: ${element.period}
- Group: ${element.group}

**Electron Configuration:**
${element.electronConfiguration}

**Physical Properties:**
- Boiling Point: ${element.boilingPoint}°C
- Melting Point: ${element.meltingPoint}°C

**Chemical Properties:**
- Electrons: ${element.number}
- Protons: ${element.number}
- Neutrons: ${Math.round(element.mass - element.number)}

${element.description ? `**Description:** ${element.description}` : ''}

${element.uses ? `**Common Uses:** ${element.uses}` : ''}

**Fun Fact:** ${element.name} is element number ${element.number} in the periodic table!`;
  };

  const compareElements = (element1: Element, element2: Element): string => {
    return `**Comparison: ${element1.name} vs ${element2.name}**

| Property | ${element1.name} | ${element2.name} |
|----------|------------------|------------------|
| Symbol | ${element1.symbol} | ${element2.symbol} |
| Atomic Number | ${element1.number} | ${element2.number} |
| Atomic Mass | ${element1.mass.toFixed(3)} u | ${element2.mass.toFixed(3)} u |
| Category | ${element1.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} | ${element2.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} |
| Period | ${element1.period} | ${element2.period} |
| Group | ${element1.group} | ${element2.group} |

**Key Differences:**
- ${element1.name} is ${element1.number < element2.number ? 'lighter' : 'heavier'} than ${element2.name}
- ${element1.name} belongs to ${element1.category} while ${element2.name} belongs to ${element2.category}
- ${element1.name} is in period ${element1.period}, group ${element1.group}
- ${element2.name} is in period ${element2.period}, group ${element2.group}`;
  };

  const findBestMatch = (query: string): string | null => {
    const normalizedQuery = query.toLowerCase().trim();
    
    // Direct match
    if (knowledgeBase[normalizedQuery]) {
      return normalizedQuery;
    }
    
    // Element-specific queries
    if (normalizedQuery.includes('tell me about') || normalizedQuery.includes('what is') || normalizedQuery.includes('information about')) {
      const element = findElement(normalizedQuery);
      if (element) {
        return 'element_info';
      }
    }
    
    // Comparison queries
    if (normalizedQuery.includes('compare') || normalizedQuery.includes('vs') || normalizedQuery.includes('versus')) {
      const words = normalizedQuery.split(' ');
      const elements = words.map(word => findElement(word)).filter(Boolean);
      if (elements.length >= 2) {
        return 'element_compare';
      }
    }
    
    // Element property queries
    if (normalizedQuery.includes('atomic number') || normalizedQuery.includes('symbol') || normalizedQuery.includes('mass')) {
      const element = findElement(normalizedQuery);
      if (element) {
        return 'element_property';
      }
    }
    
    // Partial match
    for (const key in knowledgeBase) {
      if (key.includes(normalizedQuery) || normalizedQuery.includes(key)) {
        return key;
      }
    }
    
    // Keyword matching
    const keywords = normalizedQuery.split(' ');
    for (const keyword of keywords) {
      for (const key in knowledgeBase) {
        if (key.includes(keyword) || keyword.includes(key)) {
          return key;
        }
      }
    }
    
    return null;
  };

  const generateResponse = (query: string): string => {
    const bestMatch = findBestMatch(query);
    
    // Handle element-specific queries
    if (bestMatch === 'element_info') {
      const element = findElement(query);
      if (element) {
        return getElementInfo(element);
      }
    }
    
    // Handle element comparisons
    if (bestMatch === 'element_compare') {
      const words = query.toLowerCase().split(' ');
      const elements = words.map(word => findElement(word)).filter(Boolean);
      if (elements.length >= 2) {
        return compareElements(elements[0], elements[1]);
      }
    }
    
    // Handle element property queries
    if (bestMatch === 'element_property') {
      const element = findElement(query);
      if (element) {
        return `**${element.name} Properties:**\n\nAtomic Number: ${element.number}\nSymbol: ${element.symbol}\nAtomic Mass: ${element.mass.toFixed(3)} u\nCategory: ${element.category}\nPeriod: ${element.group}\nGroup: ${element.group}`;
      }
    }
    
    // Handle general element queries
    const element = findElement(query);
    if (element) {
      return getElementInfo(element);
    }
    
    if (bestMatch) {
      const response = knowledgeBase[bestMatch];
      let answer = response.answer;
      
      // Add related topics
      if (response.related && response.related.length > 0) {
        answer += '\n\n**Related topics:** ' + response.related.join(', ');
      }
      
      return answer;
    }
    
    // Default responses for common patterns
    if (query.includes('what is') || query.includes('define')) {
      return 'I can help you with that! Could you be more specific about which chemistry concept you\'d like me to define? For example, ask about "valency", "chemical bonding", or "periodic table".';
    }
    
    if (query.includes('how') || query.includes('why')) {
      return 'That\'s a great question about chemistry! I can explain the "how" and "why" of chemical phenomena. Could you provide more details about what specific process or concept you\'d like to understand?';
    }
    
    if (query.includes('formula') || query.includes('equation')) {
      return 'I can help with chemical formulas and equations! Are you looking for a specific compound\'s formula, help balancing equations, or understanding chemical notation?';
    }
    
    return 'I\'m here to help with chemistry questions! Try asking about:\n\n- **Atomic structure**: "What is valency of Carbon?"\n- **Chemical bonding**: "Explain ionic bonds"\n- **Periodic table**: "Tell me about atomic number"\n- **Acids and bases**: "What is pH?"\n- **Organic chemistry**: "What are hydrocarbons?"\n\nFeel free to ask anything else about chemistry!';
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    
    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateResponse(inputValue),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <Bot className="w-6 h-6 mr-2" />
          AI Chemistry Assistant
        </h2>
        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
          <Sparkles className="w-4 h-4" />
          <span>Powered by AI</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-2 max-w-[80%] ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-green-500 text-white'
                }`}>
                  {message.type === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`rounded-lg p-3 ${
                  message.type === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.type === 'user' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="flex items-start space-x-2 max-w-[80%]">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about chemistry..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSendMessage}
            disabled={inputValue.trim() === '' || isTyping}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
        
        {/* Quick Questions */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            'Tell me about Oxygen',
            'What is valency of Carbon?',
            'Compare Sodium and Potassium',
            'Explain chemical bonding',
            'What is pH?',
            'Tell me about Hydrogen'
          ].map((question) => (
            <button
              key={question}
              onClick={() => setInputValue(question)}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChemistryAssistant;
