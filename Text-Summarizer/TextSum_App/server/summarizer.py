from transformers import AutoTokenizer, AutoModelForCausalLM
import torch


class Summarizer:
    def __init__(self):
        # Load the PEFT model instead of merged model 
        model_path = "C:\Text-Summarization-Llama-2-main\Text-Summarizer\Llama-2_Model\peft-cnn-summary"
        self.model = AutoModelForCausalLM.from_pretrained(
            "TinyLlama/TinyLlama-1.1B-Chat-v1.0",  # Base model
            torch_dtype=torch.float16,
            low_cpu_mem_usage=True,
            device_map="cpu",
        )
        self.tokenizer = AutoTokenizer.from_pretrained(
            "TinyLlama/TinyLlama-1.1B-Chat-v1.0"
        )
        self.tokenizer.pad_token = self.tokenizer.eos_token
        self.tokenizer.padding_side = "right"

        # Load PEFT adapter
        from peft import PeftModel

        self.model = PeftModel.from_pretrained(self.model, model_path)

    def __call__(self, text, num_sentences=3, min_length=60):
        # Use the fine-tuned model for summarization
        prompt = f"""### Instruction:
Summarize the following conversation.

### Input:
{text.strip()}

### Summary:
"""

        inputs = self.tokenizer(
            prompt, return_tensors="pt", truncation=True, max_length=512
        )

        with torch.no_grad():
            outputs = self.model.generate(
                **inputs,
                max_new_tokens=100,
                temperature=0.7,
                do_sample=True,
                pad_token_id=self.tokenizer.pad_token_id,
            )

        full_output = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
        summary = full_output[len(prompt) :].strip()

        return summary
