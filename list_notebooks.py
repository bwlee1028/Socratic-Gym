import asyncio
import json
import sys
import os

async def interact():
    cmd = ["uvx", "notebooklm-mcp-server"]
    
    try:
        proc = await asyncio.create_subprocess_exec(
            *cmd,
            stdin=asyncio.subprocess.PIPE,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE
        )
    except Exception as e:
        print(f"Failed to start process: {e}")
        return
    
    async def send(msg):
        proc.stdin.write((json.dumps(msg) + "\n").encode())
        await proc.stdin.drain()

    await send({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "initialize",
        "params": {
            "protocolVersion": "2024-11-05",
            "capabilities": {},
            "clientInfo": {"name": "test", "version": "1.0"}
        }
    })
    
    result = None
    try:
        # Read until id 1 or error
        while True:
            line = await asyncio.wait_for(proc.stdout.readline(), timeout=10)
            if not line: break
            msg = json.loads(line.decode())
            if msg.get("id") == 1:
                break
                
        await send({
            "jsonrpc": "2.0",
            "method": "notifications/initialized"
        })
        
        await send({
            "jsonrpc": "2.0",
            "id": 2,
            "method": "tools/call",
            "params": {"name": "notebook_list", "arguments": {}}
        })
        
        while True:
            line = await asyncio.wait_for(proc.stdout.readline(), timeout=30)
            if not line: break
            msg = json.loads(line.decode())
            if msg.get("id") == 2:
                result = msg
                break
    except Exception as e:
        print(f"Error during interaction: {e}")
    finally:
        if proc.returncode is None:
            proc.terminate()
            await proc.wait()
            
    if result:
        print(json.dumps(result, indent=2, ensure_ascii=False))
    else:
        # Check stderr
        stderr = await proc.stderr.read()
        print(f"No result found. Stderr: {stderr.decode()}")

if __name__ == "__main__":
    asyncio.run(interact())
