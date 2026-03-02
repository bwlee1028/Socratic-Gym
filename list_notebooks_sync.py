import subprocess
import json

def interact():
    init_req = {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "test", "version": "1.0"}}}
    init_notif = {"jsonrpc": "2.0", "method": "notifications/initialized"}
    # notebook_list 도구를 호출하여 노트북 목록을 가져옵니다.
    call_req = {"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "notebook_list", "arguments": {}}}
    
    input_data = json.dumps(init_req) + "\n" + json.dumps(init_notif) + "\n" + json.dumps(call_req) + "\n"
    
    try:
        process = subprocess.Popen(
            ["uvx", "notebooklm-mcp-server"],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            encoding='utf-8'
        )
        stdout_data, stderr_data = process.communicate(input=input_data, timeout=60)
        
        # 결과를 파싱하여 출력
        for line in stdout_data.splitlines():
            try:
                msg = json.loads(line)
                if msg.get("id") == 2:
                    print(json.dumps(msg, indent=2, ensure_ascii=False))
                    return
            except:
                continue
                
        print("Result not found in stdout.")
        print("STDERR content:")
        print(stderr_data)
    except Exception as e:
        print(f"Execution failed: {e}")

if __name__ == "__main__":
    interact()
