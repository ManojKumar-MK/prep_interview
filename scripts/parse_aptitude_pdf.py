import re
import csv
import argparse

# INSTRUCTIONS FOR USE:
# 1. Install dependencies: pip install pdfplumber pandas
# 2. Run the script: python parse_aptitude_pdf.py -i your_book.pdf -o output_questions.csv
# 
# NOTE: This script provides a structural baseline. Textbooks vary immensely in formatting, 
# so you may need to tweak the regex loops below to capture the specific numbering format 
# of whichever PDF you are scanning.

try:
    import pdfplumber
except ImportError:
    print("Please install pdfplumber: pip install pdfplumber")
    exit(1)


def parse_pdf_to_csv(input_pdf, output_csv):
    print(f"Scanning {input_pdf}...")

    questions = []
    
    # Simple regex to detect standard question patterns
    # Matches: "1. What is the average of...", "12) Find the simple interest..."
    question_pattern = re.compile(r'^(\d+[\.\)])\s+(.*)')
    
    # Matches options: "(a) 23  (b) 24  (c) 25  (d) 26" or "A. 23 B. 24"
    option_pattern = re.compile(r'([a-dA-D][\.\)])\s+([^a-dA-D]+)')

    with pdfplumber.open(input_pdf) as pdf:
        current_question = None
        
        for i, page in enumerate(pdf.pages):
            text = page.extract_text()
            if not text: continue
                
            lines = text.split('\n')
            
            for line in lines:
                line = line.strip()
                if not line: continue
                
                # Check for a new question
                q_match = question_pattern.match(line)
                if q_match:
                    if current_question:
                        questions.append(current_question)
                        
                    current_question = {
                        'title': f"Auto-Extracted Q{q_match.group(1).replace('.', '').replace(')','')}",
                        'description': q_match.group(2).strip(),
                        'opt1': '', 'opt2': '', 'opt3': '', 'opt4': '',
                        'correctOptionIndex': 0, # Requires manual key review or answer-sheet parser 
                        'difficulty': 'Medium',
                        'category': 'General Aptitude', # Modify script to detect chapter headers
                        'explanation': 'Extracted via Parser'
                    }
                    continue
                
                # If we are inside a question, check for options
                if current_question:
                    opts = option_pattern.findall(line)
                    if opts:
                        # Extract up to 4 options
                        for idx, opt_tuple in enumerate(opts[:4]):
                            opt_text = opt_tuple[1].strip()
                            if idx == 0: current_question['opt1'] = opt_text
                            elif idx == 1: current_question['opt2'] = opt_text
                            elif idx == 2: current_question['opt3'] = opt_text
                            elif idx == 3: current_question['opt4'] = opt_text
                    else:
                        # Probably continuation of question description
                        if not current_question['opt1']:
                            current_question['description'] += " " + line

        # Append final trailing question
        if current_question:
            questions.append(current_question)

    print(f"Extracted {len(questions)} potential questions.")
    
    # Write to standard Interview App CSV layout
    headers = ['title', 'description', 'opt1', 'opt2', 'opt3', 'opt4', 'correctOptionIndex', 'difficulty', 'category', 'explanation']
    
    with open(output_csv, 'w', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=headers)
        writer.writeheader()
        writer.writerows(questions)
        
    print(f"Successfully saved to {output_csv}. You can now upload this via the Admin Dashboard!")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Parse an Aptitude PDF to Interview-Prep CSV")
    parser.add_argument("-i", "--input", required=True, help="Path to input PDF")
    parser.add_argument("-o", "--output", default="extracted_questions.csv", help="Path to output CSV")
    args = parser.parse_args()
    
    parse_pdf_to_csv(args.input, args.output)
