const fs = require('fs');
const filepath = '/Users/manoj-zpt0040/Downloads/all_quantitative_aptitude_questions.json';

try {
  let jsonData = fs.readFileSync(filepath, 'utf8');
  let data = JSON.parse(jsonData);

  let arr = data.collections && data.collections.quants_aptitude 
             ? data.collections.quants_aptitude 
             : (Array.isArray(data) ? data : []);

  const initialLength = arr.length;

  // Filter out any statement-based questions
  arr = arr.filter(q => {
    const opts = q.options || [];
    const isStatementOnly = opts.some(opt => 
        /^(only\s+I|I\s+only|II\s+only|only\s+II|I\s+and\s+II|Both\s+I|I,\s*II\s*and)/i.test(opt.trim())
    );
    return !isStatementOnly;
  });

  const removed = initialLength - arr.length;

  // Replace default explanations with exact values based on the correctOptionIndex mapping
  arr.forEach(q => {
    if (q.explanation && q.explanation.includes('Refer to answer key')) {
        const charOpt = String.fromCharCode(65 + q.correctOptionIndex);
        const valOpt = q.options[q.correctOptionIndex] || 'Unknown';
        q.explanation = `The correct answer is Option ${charOpt}: ${valOpt}. For a deeper mathematical breakdown, you can review the specific chapter formulas.`;
    }
  });

  if (data.collections && data.collections.quants_aptitude) {
      data.collections.quants_aptitude = arr;
  } else if (Array.isArray(data)) {
      data = arr;
  }

  // Rewrite the cleansed JSON over the exact same file
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
  
  console.log(`Success! Fixed dataset in place at ${filepath}.`);
  console.log(`Filtered out ${removed} complex statement questions.`);
  console.log(`Rewrote explanations for ${arr.length} remaining valid questions.`);

} catch (err) {
  console.error("Error processing JSON file:", err.message);
}
