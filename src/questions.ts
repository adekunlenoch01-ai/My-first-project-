import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: '1',
    category: 'General',
    question: 'What is the basic definition of a "Tissue" according to the synopsis?',
    options: ['A single cell performing all functions', 'A combination of similar cells to carry out a function', 'A group of different organs working together', 'A collection of fluids in the body'],
    correctAnswer: 1,
    explanation: 'Tissue is defined as a combination of similar cells to carry out a function.'
  },
  {
    id: '2',
    category: 'General',
    question: 'The human body is made up of how many basic types of tissues?',
    options: ['Two', 'Three', 'Four', 'Five'],
    correctAnswer: 2,
    explanation: 'The human body is made up of four basic tissues: epithelial, connective, muscular, and nervous tissue.'
  },
  {
    id: '3',
    category: 'Epithelial',
    question: 'Which of the following is NOT a primary function of epithelial tissue?',
    options: ['Protection', 'Secretion', 'Locomotion', 'Absorption'],
    correctAnswer: 2,
    explanation: 'Functions include protection, secretion, absorption, and forming glands & ducts. Locomotion is a function of muscular tissue.'
  },
  {
    id: '4',
    category: 'Epithelial',
    question: 'An epithelium is referred to as "simple" when:',
    options: ['It has multiple layers', 'All cells rest on the basement membrane', 'It contains only fibroblasts', 'It is found in the heart'],
    correctAnswer: 1,
    explanation: 'An epithelium is simple when all the cells rest on the basement membrane.'
  },
  {
    id: '5',
    category: 'Epithelial',
    question: 'Which type of simple epithelium is described as having flattened cells with an ovoid nucleus?',
    options: ['Simple Cuboidal', 'Simple Columnar', 'Simple Squamous', 'Pseudostratified'],
    correctAnswer: 2,
    explanation: 'Simple squamous epithelium features flattened cells with an ovoid nucleus.'
  },
  {
    id: '6',
    category: 'Epithelial',
    question: 'Where is simple squamous epithelium specifically found for rapid exchange of substances?',
    options: ['Stomach', 'Epithelial lining of alveoli', 'Thyroid gland', 'Epidermis'],
    correctAnswer: 1,
    explanation: 'It allows rapid exchange of substances, e.g., the epithelial lining of alveoli (air sacs of lungs).'
  },
  {
    id: '7',
    category: 'Epithelial',
    question: 'In Simple Cuboidal epithelium, the height of the cell is:',
    options: ['Greater than the width', 'Less than the width', 'Equal to the width', 'Twice the width'],
    correctAnswer: 2,
    explanation: 'In cuboidal epithelium, the height of the cell is equal to the width.'
  },
  {
    id: '8',
    category: 'Epithelial',
    question: 'Where would you typically find Simple Cuboidal epithelium?',
    options: ['Lining of alveoli', 'Lining of fallopian tubes', 'Lining of follicles of thyroid gland', 'Lining of esophagus'],
    correctAnswer: 2,
    explanation: 'Simple cuboidal epithelium is found in the follicles of the thyroid gland.'
  },
  {
    id: '9',
    category: 'Epithelial',
    question: 'The nuclei in Simple Columnar epithelium are characterized as being:',
    options: ['Central and round', 'Basal and vertically elongated', 'Peripheral and flat', 'Ovoid and central'],
    correctAnswer: 1,
    explanation: 'Columnar cells have nuclei that are basal (at the bottom) and vertically elongated.'
  },
  {
    id: '10',
    category: 'Epithelial',
    question: 'Which organ is lined by simple columnar epithelium to aid protection and absorption?',
    options: ['Urinary bladder', 'Fallopian tubes', 'Trachea', 'Heart'],
    correctAnswer: 1,
    explanation: 'Simple columnar epithelium lines the fallopian tubes.'
  },
  {
    id: '11',
    category: 'Epithelial',
    question: 'What does "Pseudo" mean in Pseudostratified epithelium?',
    options: ['Multi-layered', 'Tall', 'False', 'True'],
    correctAnswer: 2,
    explanation: 'Pseudo means False. It gives a false appearance of being multi-layered.'
  },
  {
    id: '12',
    category: 'Epithelial',
    question: 'In Pseudostratified epithelium, which of the following is true?',
    options: ['Only tall cells rest on the basement membrane', 'Some cells are short, others tall, but all rest on the basement membrane', 'It is truly multi-layered', 'It is found in the esophagus'],
    correctAnswer: 1,
    explanation: 'All cells rest on the basement membrane, even though they have different heights.'
  },
  {
    id: '13',
    category: 'Epithelial',
    question: 'Where is Pseudostratified epithelium commonly found?',
    options: ['Thyroid follicles', 'Trachea', 'Urinary bladder', 'Alveoli'],
    correctAnswer: 1,
    explanation: 'It is found in the tracheal lining (respiratory epithelium).'
  },
  {
    id: '14',
    category: 'Epithelial',
    question: 'Stratified epithelium is defined as being:',
    options: ['Single layered', 'Flat', 'Multilayered', 'Fibrous'],
    correctAnswer: 2,
    explanation: 'Stratified epithelium is a multilayered epithelium.'
  },
  {
    id: '15',
    category: 'Epithelial',
    question: 'Which kind of stratified epithelium lines the urinary bladder and is distensible?',
    options: ['Squamous non-keratinized', 'Transitional', 'Squamous keratinized', 'Columnar'],
    correctAnswer: 1,
    explanation: 'Transitional epithelium lines organs like the urinary bladder because it is distensible (stretchy).'
  },
  {
    id: '16',
    category: 'Epithelial',
    question: 'In Stratified Squamous non-keratinized epithelium, the basal cells are:',
    options: ['Squamous', 'Cuboidal', 'Columnar', 'Ovoid'],
    correctAnswer: 2,
    explanation: 'In this tissue, the basal cells (bottom layer) are columnar.'
  },
  {
    id: '17',
    category: 'Epithelial',
    question: 'The epithelial lining of the esophagus is an example of which tissue?',
    options: ['Simple Squamous', 'Stratified Squamous keratinized', 'Stratified Squamous non-keratinized', 'Transitional'],
    correctAnswer: 2,
    explanation: 'The esophagus is lined with stratified squamous non-keratinized epithelium.'
  },
  {
    id: '18',
    category: 'Epithelial',
    question: 'What is the function of the keratin layer in stratified squamous keratinized epithelium?',
    options: ['Allowing rapid gas exchange', 'Preventing water evaporation and absorption', 'Secretion of mucus', 'Locomotion'],
    correctAnswer: 1,
    explanation: 'Keratin prevents water from being evaporated or absorbed into the body.'
  },
  {
    id: '19',
    category: 'Epithelial',
    question: 'The epidermis of the skin consists of which type of epithelium?',
    options: ['Simple Columnar', 'Pseudostratified', 'Stratified Squamous keratinized', 'Transitional'],
    correctAnswer: 2,
    explanation: 'The skin epidermis is stratified squamous keratinized epithelium.'
  },
  {
    id: '20',
    category: 'Connective',
    question: 'What are the three main components of Connective Tissue?',
    options: ['Cells, Fibres, and Matrix', 'Neurons, Axons, and Dendrites', 'Myofibrils, Striations, and Sarcomeres', 'Glands, Ducts, and Keratin'],
    correctAnswer: 0,
    explanation: 'Connective tissue is made up of cells, fibres, and matrix.'
  },
  {
    id: '21',
    category: 'Connective',
    question: 'What is the "Matrix" of connective tissue composed of?',
    options: ['Pure cells', 'Ground substance and fibres', 'Plasma and blood cells', 'Keratin and collagen'],
    correctAnswer: 1,
    explanation: 'Matrix is composed of ground substance and fibres.'
  },
  {
    id: '22',
    category: 'Connective',
    question: 'Which of the following is a function of connective tissue?',
    options: ['Pumping blood', 'Medium for exchange of nutrients and oxygen', 'Sending brain signals', 'Rapid gas exchange in lungs'],
    correctAnswer: 1,
    explanation: 'It acts as a medium for exchange of nutrients, metabolites, and oxygen between blood and cells.'
  },
  {
    id: '23',
    category: 'Connective',
    question: 'These cells synthesize collagen and elastic fibres:',
    options: ['Adipose cells', 'Plasma cells', 'Fibroblasts', 'Macrophages'],
    correctAnswer: 2,
    explanation: 'Fibroblasts synthesize collagen and elastic fibres and lay down the matrix.'
  },
  {
    id: '24',
    category: 'Connective',
    question: 'Fibrocytes are known as the _____ form of fibroblasts.',
    options: ['Immature', 'Mature', 'Degenerated', 'Dividing'],
    correctAnswer: 1,
    explanation: 'Fibrocytes are the mature form of fibroblasts.'
  },
  {
    id: '25',
    category: 'Connective',
    question: 'Which connective tissue cells have a "signet ring" appearance?',
    options: ['Plasma cells', 'Adipose / fat cells', 'Mast cells', 'Pigment cells'],
    correctAnswer: 1,
    explanation: 'Adipose cells have a fat globule that pushes the nucleus to the periphery, creating a signet ring look.'
  },
  {
    id: '26',
    category: 'Connective',
    question: 'What is the primary function of Adipose cells?',
    options: ['Synthesize matrix', 'Store fat in their cytoplasm', 'Fight infection', 'Produce melanin'],
    correctAnswer: 1,
    explanation: 'Their function is to store fat in their cytoplasm.'
  },
  {
    id: '27',
    category: 'Connective',
    question: 'Plasma cells have a nucleus that is described as having a _____ appearance.',
    options: ['Signet ring', 'Cart wheel', 'Ovoid', 'Basal'],
    correctAnswer: 1,
    explanation: 'Plasma cells feature a cart wheel nucleus.'
  },
  {
    id: '28',
    category: 'Connective',
    question: 'Which organelle are Plasma cells rich in?',
    options: ['Mitochondria', 'Rough Endoplasmic Reticulum (rER)', 'Lysosomes', 'Chloroplasts'],
    correctAnswer: 1,
    explanation: 'Plasma cells are rich in rER for synthesizing immunoglobulins.'
  },
  {
    id: '29',
    category: 'Connective',
    question: 'Mast cells are primarily involved in:',
    options: ['Storing fat', 'Synthesizing collagen', 'Inflammatory reactions', 'Engulfing foreign particles'],
    correctAnswer: 2,
    explanation: 'Mast cells are involved in inflammatory reactions.'
  },
  {
    id: '30',
    category: 'Connective',
    question: 'The function of Macrophages is to:',
    options: ['Engulf various foreign particles', 'Lining of organs', 'Pumping blood', 'Produce skin color'],
    correctAnswer: 0,
    explanation: 'Macrophages engulf foreign particles.'
  },
  {
    id: '31',
    category: 'Connective',
    question: 'White Blood Cells are also known as:',
    options: ['Fibrocytes', 'Leucocytes', 'Macrophages', 'Mesenchymal cells'],
    correctAnswer: 1,
    explanation: 'White Blood Cells (WBCs) are known as leucocytes.'
  },
  {
    id: '32',
    category: 'Connective',
    question: 'What is the role of Pigment cells?',
    options: ['Storing fat', 'Impart color to skin and offer protection from UV rays', 'Synthesize collagen', 'Divide into variety of cell types'],
    correctAnswer: 1,
    explanation: 'Pigment cells impart color to skin and offer protection against ultraviolet rays.'
  },
  {
    id: '33',
    category: 'Connective',
    question: 'Undifferentiated cells that can differentiate into a variety of cell types are:',
    options: ['Plasma cells', 'Mesenchymal cells', 'Fibroblasts', 'Mast cells'],
    correctAnswer: 1,
    explanation: 'Mesenchymal cells are undifferentiated and can become various cell types.'
  },
  {
    id: '34',
    category: 'Connective',
    question: 'Which fibres offer great tensile strength and are found in tendons?',
    options: ['Elastic fibres', 'Reticular fibres', 'Collagen fibres', 'Nervous fibres'],
    correctAnswer: 2,
    explanation: 'Collagen fibres offer great tensile strength and are found in tendons.'
  },
  {
    id: '35',
    category: 'Connective',
    question: 'Where would you expect to find Elastic fibres?',
    options: ['Tendons', 'Spleen', 'Wall of large arteries', 'Follicles of thyroid'],
    correctAnswer: 2,
    explanation: 'Elastic fibres are found in the wall of large arteries and ligamentum nuchae.'
  },
  {
    id: '36',
    category: 'Connective',
    question: 'Reticular fibres can only be seen by:',
    options: ['Regular H&E stains', 'Special stain', 'Naked eye', 'X-ray'],
    correctAnswer: 1,
    explanation: 'They are a special type of collagen seen only by special stain.'
  },
  {
    id: '37',
    category: 'Connective',
    question: 'Which organ framework uses reticular fibres?',
    options: ['Heart', 'Spleen', 'Skin', 'Esophagus'],
    correctAnswer: 1,
    explanation: 'They are seen in the framework of the spleen, liver, and lymph nodes.'
  },
  {
    id: '38',
    category: 'Connective',
    question: 'Which of the following belongs to "Specialized Connective Tissue"?',
    options: ['Adipose tissue', 'Loose connective tissue', 'Bone', 'Mucoid tissue'],
    correctAnswer: 2,
    explanation: 'Specialized connective tissue comprises bones, cartilages, and hemolymphoid tissue.'
  },
  {
    id: '39',
    category: 'Connective',
    question: 'Cartilage can be categorized as:',
    options: ['Hyaline, Elastic, or Fibrocartilage', 'Skeletal or Cardiac', 'Simple or Stratified', 'Voluntary or Involuntary'],
    correctAnswer: 0,
    explanation: 'Types of cartilage include hyaline, elastic, and fibrocartilage.'
  },
  {
    id: '40',
    category: 'Connective',
    question: 'Bone is made up of:',
    options: ['Only organic substances', 'Only inorganic substances', 'Organic and inorganic substances', 'Just fibres'],
    correctAnswer: 2,
    explanation: 'Bone is made up of both organic and inorganic substances.'
  },
  {
    id: '41',
    category: 'Connective',
    question: 'What falls into the "Hemolymphoid tissue" group?',
    options: ['Skin and hair', 'Blood and lymphatics', 'Brain and spinal cord', 'Stomach and liver'],
    correctAnswer: 1,
    explanation: 'Blood and lymphatics fall into the hemolymphoid tissue group.'
  },
  {
    id: '42',
    category: 'Muscular',
    question: 'Which type of muscle tissue helps in locomotion, such as the biceps femoris?',
    options: ['Smooth muscle', 'Skeletal muscle', 'Cardiac muscle', 'Non-striated muscle'],
    correctAnswer: 1,
    explanation: 'Skeletal muscle helps in locomotion (voluntary movement).'
  },
  {
    id: '43',
    category: 'Muscular',
    question: 'Smooth muscles are typically found in:',
    options: ['Biceps', 'Heart', 'Viscera (e.g., wall of stomach)', 'Skin epidermis'],
    correctAnswer: 2,
    explanation: 'Smooth muscles are present in the viscera, such as the wall of the stomach.'
  },
  {
    id: '44',
    category: 'Muscular',
    question: 'Cardiac muscle is seen only in the:',
    options: ['Lungs', 'Heart', 'Brain', 'Kidneys'],
    correctAnswer: 1,
    explanation: 'Cardiac muscle is located only in the heart.'
  },
  {
    id: '45',
    category: 'Muscular',
    question: 'Contraction of Cardiac muscle helps in:',
    options: ['Locomotion', 'Pumping blood throughout the body', 'Digestion', 'Protection from UV rays'],
    correctAnswer: 1,
    explanation: 'Cardiac muscle contraction pumps blood throughout the body.'
  },
  {
    id: '46',
    category: 'Nervous',
    question: 'What are the three systems the Nervous System consists of?',
    options: ['Central, Peripheral, and Autonomic', 'Epithelial, Muscular, and Connective', 'Skeletal, Fibrous, and Fluid', 'Loose, Dense, and Adipose'],
    correctAnswer: 0,
    explanation: 'It consists of the central nervous system, peripheral nervous system, and autonomic nervous system.'
  },
  {
    id: '47',
    category: 'Nervous',
    question: 'The main function of nervous tissue is:',
    options: ['Differentiating into varieties of cells', 'Sending information to brain and bringing responses back', 'Supporting different parts of the body', 'Preventing water evaporation'],
    correctAnswer: 1,
    explanation: 'It helps in sending different kinds of information to the brain and bringing its responses back to effector organs.'
  },
  {
    id: '48',
    category: 'General',
    question: 'Which of the following is a "General" connective tissue?',
    options: ['Bone', 'Cartilage', 'Loose connective tissue', 'Blood'],
    correctAnswer: 2,
    explanation: 'Loose, dense, mucoid, and adipose are "General" connective tissues.'
  },
  {
    id: '49',
    category: 'General',
    question: 'According to the conclusion, healthy tissues require:',
    options: ['Only one type of cell', 'The proper mix of cells oriented correctly', 'Rapid cell death', 'A lack of matrix'],
    correctAnswer: 1,
    explanation: 'Healthy tissues require the proper mix of cells, oriented correctly and dividing at an appropriate rate.'
  },
  {
    id: '50',
    category: 'General',
    question: 'What is the course code for this study material?',
    options: ['BIO-101', 'TAU-BMS 128', 'HIST-202', 'ANAT-111'],
    correctAnswer: 1,
    explanation: 'The course code is TAU-BMS 128 (Animal Forms and Function).'
  }
];
